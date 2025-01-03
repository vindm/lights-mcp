import { Button } from '#/packages/ui';
import {
  AdBreakdownChartSettingsModel,
  GALLERY_CARDS_ORIENTATION
} from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

export const GalleryChartSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = ({ settingsModel }) => {
  const xAxisSettings = settingsModel?.modelValue?.[AxisAssignment.X]?.[0];

  const setOrientation = (orientation: GALLERY_CARDS_ORIENTATION) => {
    settingsModel.handleAxisSettingsChange(settingsModel?.config?.breakdownAxis, 0, {
      galleryCardsOrientation: orientation
    });
  };

  return (
    <div className={'pt-4 gap-4 flex flex-col w-full'}>
      <div className='flex flex-col gap-2'>
        <span className={'text-xs font-medium text-gray-500 tracking-wide'}>Cards orientation</span>
        <div className='flex gap-2'>
          <OrientationButton
            isActive={xAxisSettings.galleryCardsOrientation === GALLERY_CARDS_ORIENTATION.SQUARE}
            onClick={() => {
              setOrientation(GALLERY_CARDS_ORIENTATION.SQUARE);
            }}
          >
            Square
          </OrientationButton>
          <OrientationButton
            isActive={xAxisSettings.galleryCardsOrientation === GALLERY_CARDS_ORIENTATION.PORTRAIT}
            onClick={() => {
              setOrientation(GALLERY_CARDS_ORIENTATION.PORTRAIT);
            }}
          >
            Portrait
          </OrientationButton>
        </div>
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
