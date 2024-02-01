import React from 'react';
import { QueueListIcon } from '@heroicons/react/24/outline';
import { classNames, Skeleton, truncateText } from '#/packages/ui';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import type { ModelField } from '#/src/types/ModelField';
import { AssetTypeOptions } from '#/src/constants/AssetTypeOptions';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useVisualizationQueryResult } from '#/src/components/visualizations/useVisualizationQueryResult';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../ChartLayout';
import { MeasurementsSelect } from './MeasurementsSelect';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/useColorScale';

type GalleryChartProps = {
  model: AdBreakdownModel;
  width: number;
  height: number;
  countAdId?: number;
  modelFields?: ModelField[];
  disabled?: boolean;
  measurementOptions?: MetricsDropdownOption[];
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
};

export const GalleryChart = (props: GalleryChartProps) => {
  const { model, modelFields, measurementOptions, countAdId, height, openData, openMedia } = props;

  const {
    isLoading,
    data: loadedData,
    loadedBreakdown,
    selectedRows,
    selectedColumns,
    includeThumbnail,
    visualization
  } = useVisualizationQueryResult({
    model
  });

  const xAxisColumn = visualization.columns.find(
    (column) => column.axisAssignment === AxisAssignment.X
  );
  const yAxisColumns = visualization.columns.filter(
    (column) => column.axisAssignment === AxisAssignment.Y
  );

  const xKey = xAxisColumn?.propertyName as string;
  const yKeys = yAxisColumns?.map((column) => column.propertyName as string);

  const isEmptyFiltered =
    !isLoading && !loadedData?.length && model.modelData.config.filters?.length > 0;
  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || Math.floor(props.width / 250),
    breakdown: (xKey || loadedBreakdown) as Breakdown,
    model
  });

  const keys = showPlaceholder ? placeholder.keys : yKeys;
  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.GALLERY}
      chartOptions={
        <MeasurementsSelect
          model={model}
          selectedColumns={selectedColumns}
          visualization={visualization}
          options={measurementOptions}
          disabled={props.disabled}
        />
      }
      width={props.width}
      height={height}
      style={data?.length ? { height: 'auto', minHeight: height } : null}
      isLoading={isLoading}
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
            <div key={item[xKey]} className={'rounded border border-neutral-2 hover:bg-gray-100'}>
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
