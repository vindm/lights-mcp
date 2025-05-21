import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';
import { modelFieldsKeysMap } from '../constants/modelFieldsKeysMap';

export const normalizeBreakdownTitle = (props: {
  keys: (CustomDimension | ModelField['propertyName'])[];
  data: any;
  title?: string;
  adsAccounts?: AdsAccount[];
}) => {
  const { keys, data, title, adsAccounts } = props;

  if (keys.length === 0 || keys[0] === Breakdown.NONE) {
    return 'All ads';
  }

  const label =
    title ||
    keys
      .map((propertyName) => {
        if (
          [Breakdown.AD_ACCOUNT_NAME, Breakdown.AD_ACCOUNT_ID].includes(propertyName as Breakdown)
        ) {
          return (
            data?.accountName ||
            adsAccounts?.find(
              (item) => String(item.adsAccountId) === String(data?.[Breakdown.AD_ACCOUNT_ID])
            )?.adsAccountName ||
            'None'
          );
        }

        if ([Breakdown.PLATFORM].includes(propertyName as Breakdown)) {
          const platform = data?.[Breakdown.PLATFORM] as Platform;
          return PLATFORM_DECL[platform]?.name || title || platform || 'None';
        }

        const formattedLabel =
          modelFieldsKeysMap?.[propertyName]?.[data?.[propertyName]] ||
          data?.[propertyName as Breakdown];

        if (formattedLabel) {
          return formattedLabel;
        }

        return (
          formatBreakdownLabel(propertyName as Breakdown, data?.[propertyName as Breakdown]) ||
          'None'
        );
      })
      .filter(Boolean)
      .join(' | ') ||
    'None';

  return label;
};
