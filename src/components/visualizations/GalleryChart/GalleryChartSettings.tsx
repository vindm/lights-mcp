import { useContext } from 'react';
import { ReportContext } from '#/packages/content-item/components/ReportContextProvider';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import {
  AdBreakdownChartSettingsModel,
  GALLERY_CARDS_ORIENTATION
} from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/packages/model-field';
import { Button, Checkbox } from '#/packages/ui';
import { Slider } from '#/packages/ui/src/components/Slider';
import { NumericValueControl } from '#/src/components/filters/filter/controls/NumericValueControl';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';
import { GalleryThumbnailsControl } from './GalleryThumbnailsControl';

const MAX_NUMBER_ADS_LOADED = 10000;
const MIN_NUMBER_ADS_LOADED = 1;

const MAX_ITEMS_PER_ROW = 7;
const MIN_ITEMS_PER_ROW = 1;

export const GalleryChartSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = ({ settingsModel }) => {
  const { type: reportType } = useContext(ReportContext);
  const xAxisSettings = settingsModel?.modelValue?.[AxisAssignment.X]?.[0];

  const setOrientation = (orientation: GALLERY_CARDS_ORIENTATION) => {
    settingsModel.handleAxisSettingsChange(settingsModel?.config?.breakdownAxis, 0, {
      galleryCardsOrientation: orientation
    });
  };

  const setNumberAdsLoaded = (adsLoaded: string) => {
    const numberAdsLoaded = Math.round(Number(adsLoaded));

    if (numberAdsLoaded > MAX_NUMBER_ADS_LOADED || numberAdsLoaded < MIN_NUMBER_ADS_LOADED) {
      return;
    }

    settingsModel.handleAxisSettingsChange(settingsModel?.config?.breakdownAxis, 0, {
      numberAdsLoaded
    });
  };

  const setModelItemsPerRow = (itemsPerRow: number | undefined) => {
    settingsModel.handleAxisSettingsChange(settingsModel?.config?.breakdownAxis, 0, {
      itemsPerRow: itemsPerRow === undefined ? itemsPerRow : MAX_ITEMS_PER_ROW + 1 - itemsPerRow
    });
  };

  return (
    <div className={'pt-4 gap-8 flex flex-col w-full'}>
      <div className='flex flex-col gap-2'>
        <span className={'text-xs font-medium text-gray-500 tracking-wide'}>Cards orientation</span>
        <div className='flex gap-2'>
          <OrientationButton
            isActive={xAxisSettings?.galleryCardsOrientation === GALLERY_CARDS_ORIENTATION.SQUARE}
            onClick={() => {
              setOrientation(GALLERY_CARDS_ORIENTATION.SQUARE);
            }}
          >
            Square
          </OrientationButton>
          <OrientationButton
            isActive={xAxisSettings?.galleryCardsOrientation === GALLERY_CARDS_ORIENTATION.PORTRAIT}
            onClick={() => {
              setOrientation(GALLERY_CARDS_ORIENTATION.PORTRAIT);
            }}
          >
            Portrait
          </OrientationButton>
        </div>
      </div>

      <div className={'flex flex-col'}>
        <span className={'text-xs font-medium text-gray-500 tracking-wide'}>Cards size</span>

        <Slider
          value={
            xAxisSettings?.itemsPerRow === undefined
              ? 5
              : MAX_ITEMS_PER_ROW + 1 - xAxisSettings?.itemsPerRow
          }
          isDisabled={!xAxisSettings.itemsPerRow}
          setValue={setModelItemsPerRow}
          max={MAX_ITEMS_PER_ROW}
          min={MIN_ITEMS_PER_ROW}
          tip={!xAxisSettings.itemsPerRow && `Cards' size relies on screen resolution`}
          tipProps={{
            positionStrategy: 'fixed',
            place: 'top'
          }}
        />

        <div className='flex gap-2 mt-2 text-xs items-center'>
          <Checkbox
            color={'primary'}
            id={'dynamic-size'}
            onChange={() => {
              setModelItemsPerRow(xAxisSettings.itemsPerRow ? undefined : 5);
            }}
            isSelected={!xAxisSettings.itemsPerRow}
            size={'sm'}
          />
          <label htmlFor={'dynamic-size'}>Dynamic size</label>
        </div>
      </div>

      <div className={'flex flex-col gap-y-4'}>
        {reportType !== ContentItemType.CATEGORIZATION_REPORT && (
          <div className={'flex flex-col gap-2'}>
            <span className={'text-xs font-medium text-gray-500 tracking-wide'}>
              Amount of items loaded in gallery
            </span>

            <NumericValueControl
              format={FieldRenderFormat.NUMBER}
              size={'sm'}
              type={'number'}
              step={'1'}
              max={MAX_NUMBER_ADS_LOADED.toString()}
              min={MIN_NUMBER_ADS_LOADED.toString()}
              placeholder={'10, e.g.'}
              className={'max-w-32'}
              value={xAxisSettings.numberAdsLoaded ?? DEFAULT_SELECTED_ITEMS_COUNT}
              onChange={(event) => {
                setNumberAdsLoaded(event.target.value);
              }}
            />
          </div>
        )}

        <GalleryThumbnailsControl settingsModel={settingsModel} />
      </div>
    </div>
  );
};

const OrientationButton: React.FC<{
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ children, isActive, onClick }) => (
  <Button
    isActive={isActive}
    color='primary'
    weight='outline'
    wFull
    className='py-2'
    onClick={onClick}
  >
    {children}
  </Button>
);
