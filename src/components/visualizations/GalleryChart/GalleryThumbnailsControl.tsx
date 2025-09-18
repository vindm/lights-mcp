import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { AxisSettingsCheckbox } from '../Chart/settings/AxisSettingsCheckbox';

export const GalleryThumbnailsControl = ({
  settingsModel
}: {
  settingsModel: AdBreakdownChartSettingsModel;
}) => {
  const { modelValue } = settingsModel;
  const { galleryThumbnails } = modelValue[AxisAssignment.X][0];

  return (
    <AxisSettingsCheckbox
      size={'sm'}
      tip={['Remove the thumbnails from the chart to simplify the view.']}
      isSelected={!galleryThumbnails}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(AxisAssignment.X, 0, {
          galleryThumbnails: !val
        })
      }
    >
      Hide thumbnails
    </AxisSettingsCheckbox>
  );
};
