import React, { useCallback, useContext, useMemo, useState } from 'react';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { useEnhancedModelFields } from '#/packages/ai-copilot/components/research/artifacts/useEnhancedModelFields';
import { useNormalizedDataAndColumns } from '#/packages/ai-copilot/components/research/artifacts/useNormalizedColumns';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { Button } from '#/packages/ui';
import { useColumnsColorScale } from '#/src/components/visualizations/Chart/scale/useColorScale';
import { GalleryGrid } from '#/src/components/visualizations/GalleryChart/GalleryLayout';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';

export const ArtifactGallery = (props) => {
  const { data: initialData, columns: initialColumns, breakdownKeys = ['adName'], width } = props;

  const { data, columns } = useNormalizedDataAndColumns({
    columns: initialColumns,
    data: initialData
  });

  const { adsAccountIds, currency = 'USD' } = useContext(ChatWithDataContext);
  const enhancedModelFieldsMap = useEnhancedModelFields({ columns });

  const [selectedAd, setSelectedAd] = useState(null);

  const safeCallbacks = {
    openMedia: useCallback((item) => setSelectedAd(item), []),
    openData: useCallback((item) => console.warn('Ad data:', item), []),
    onExclude: useCallback((key, value) => console.warn('Exclude filter:', { key, value }), [])
  };

  const metricKeys = useMemo(
    () =>
      Object.keys(data?.[0] || {}).filter(
        (key) =>
          ![...breakdownKeys, 'name', 'thumbnailUrl', 'assetType'].includes(key) &&
          !key.endsWith('_prev')
      ),
    [data, breakdownKeys]
  );

  const xKeys = useMemo(
    () =>
      Object.keys(data?.[0] || {}).filter(
        (key) =>
          ![...metricKeys, 'thumbnailUrl', 'assetType'].includes(key) && !key.endsWith('_prev')
      ),
    [data, metricKeys]
  );

  const columnColorsScale = useColumnsColorScale({
    columns: metricKeys
  });

  const itemWidth = Math.min(Math.max(width - 32 - 24 - 48, 100), 250);

  const size = 'md';
  const itemsPerRow = Math.max(1, Math.floor(width / itemWidth));

  const finalItems = data.map((item) => {
    return [
      ...columns,
      ...[...xKeys, 'thumbnailUrl', 'assetType'].map(
        (key) => columns.find((c) => c.key === key) || { key }
      )
    ].reduce((acc, column) => {
      return {
        ...acc,
        [column.key]: item[column.key],
        thumbnailUrl:
          item.thumbnailUrl?.includes('.png') ||
          item.thumbnailUrl?.includes('.jpg') ||
          item.thumbnailUrl?.includes('.jpeg')
            ? item.thumbnailUrl
            : undefined,
        previousPeriod:
          typeof item[`${column.key}_prev`] !== 'undefined'
            ? {
                ...acc.previousPeriod,
                [column.key]: item[`${column.key}_prev`]
              }
            : acc.previousPeriod
      };
    }, {});
  });

  return (
    <div className='w-full space-y-4'>
      <GalleryGrid itemsPerRow={itemsPerRow}>
        {finalItems.map((item, index) => (
          <GallerySnippet
            key={item.id || index}
            item={item}
            xKeys={xKeys}
            isStatic
            size={size}
            currency={currency}
            adsAccountIds={adsAccountIds}
            includeThumbnail={true}
            showPlaceholder={false}
            selectedColumns={metricKeys}
            colorScale={columnColorsScale}
            parentHeight={280}
            modelFieldsMap={enhancedModelFieldsMap}
            galleryCardsOrientation={GALLERY_CARDS_ORIENTATION.VERTICAL}
            {...safeCallbacks}
          />
        ))}
      </GalleryGrid>

      {selectedAd && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-lg max-w-2xl max-h-[80vh] overflow-auto'>
            <div className='p-6'>
              <div className='flex items-start gap-4 mb-4'>
                {selectedAd.thumbnailUrl && (
                  <img
                    src={selectedAd.thumbnailUrl}
                    alt='Ad creative'
                    className='w-48 h-48 object-cover rounded-lg'
                  />
                )}
                <div className='flex-1'>
                  <h3 className='font-semibold text-xl mb-3'>
                    {normalizeBreakdownTitle({
                      data: selectedAd,
                      keys: breakdownKeys
                    })}
                  </h3>
                  <div className='grid grid-cols-2 gap-3 text-sm'>
                    {Object.entries(selectedAd).map(([key, value]) => {
                      if (key.includes('thumbnail') || key === 'adName' || key === 'previousPeriod')
                        return null;
                      return (
                        <div key={key}>
                          <span className='text-gray-600'>{key}:</span>
                          <span className='ml-2 font-semibold'>{value}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <Button onClick={() => setSelectedAd(null)} color='neutral' className='w-full'>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
