import { QueueListIcon } from '@heroicons/react/24/outline';
import React, { useMemo } from 'react';
import { Skeleton, classNames, truncateText } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { Thumbnail } from '#/src/components/Thumbnail';
import { useVisualizationQueryResult } from '#/src/components/visualizations/useVisualizationQueryResult';
import { AssetTypeOptions } from '#/src/constants/AssetTypeOptions';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdCreativeAssetType } from '#/src/types/AdCreative';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import { MeasurementsSelect } from './MeasurementsSelect';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../ChartLayout';

type GalleryChartProps = {
  id: string;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
  width: number;
  height: number;
  countAdId?: number;
  disabled?: boolean;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
};

export const GalleryChart = (props: GalleryChartProps) => {
  const {
    model,
    modelFields,
    measurementOptions,
    countAdId,
    height,
    disabled,
    isError: isDataError,
    isLoading: isDataLoading,
    openData,
    openMedia
  } = props;

  const {
    isLoading,
    data: loadedData,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns
  } = useVisualizationQueryResult({
    model,
    disabled
  });

  const xKey = xAxisColumns?.[0] || loadedBreakdown;
  const yKeys = yAxisColumns || [];

  const isEmptyFiltered =
    !isLoading &&
    !isDataLoading &&
    !loadedData?.length &&
    model.modelData.config.filters?.length > 0;
  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || Math.floor(props.width / 250),
    breakdown: (xKey || loadedBreakdown) as Breakdown,
    model
  });

  const keys = (showPlaceholder ? placeholder.keys : yKeys) || [];
  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.GALLERY}
      chartOptions={
        <MeasurementsSelect
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          options={measurementOptions}
          // disabled={props.disabled}
        />
      }
      width={props.width}
      height={height}
      style={data?.length ? { height: 'auto', minHeight: height } : null}
      isLoading={isLoading}
      isDataLoading={isDataLoading}
      isDataError={isDataError}
      isEmpty={!data?.length}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
    >
      <div
        className={classNames('grid gap-4 py-4')}
        style={{
          gridTemplateColumns: `repeat(${Math.floor(props.width / 250)}, minmax(0, 1fr))`
        }}
      >
        {data?.map((item) => {
          const assetTypeConfig = AssetTypeOptions[item?.assetType as AdCreativeAssetType] || {
            label: 'Image',
            icon: QueueListIcon
          };

          return (
            <div className={'rounded border border-neutral-2 hover:bg-gray-100'}>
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
                      {truncateText(item[xKey] || 'None', 144)}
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
                    <h3 className={'truncate text-sm font-semibold'}>{item[xKey]}</h3>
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
    </ChartLayout>
  );
};
