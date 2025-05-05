import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';
import { CustomDimension } from '#/src/types/CustomDimension';

export const normalizeBreakdownTitle = (props: {
  keys: (CustomDimension | ModelField['propertyName'])[];
  data: any;
  title?: any;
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
        if ([Breakdown.AD_ACCOUNT_NAME, Breakdown.AD_ACCOUNT_ID].includes(propertyName)) {
          return (
            data?.accountName ||
            adsAccounts?.find(
              (item) => String(item.adsAccountId) === String(data?.[Breakdown.AD_ACCOUNT_ID])
            )?.adsAccountName ||
            'None'
          );
        }
        if ([Breakdown.PLATFORM].includes(propertyName)) {
          const platform = data?.[Breakdown.PLATFORM] as Platform;
          return PLATFORM_DECL[platform]?.name || title || platform || 'None';
        }

        if ([Breakdown.ASSET_TYPE].includes(propertyName)) {
          return (
            {
              VIDEO: 'Video',
              IMAGE: 'Image',
              CAROUSEL: 'Carousel',
              ARTICLE: 'Article',
              REFERENCE: 'Reference'
            }[data?.[propertyName]] || data?.[propertyName]
          );
        }

        return formatBreakdownLabel(propertyName, data?.[propertyName]) || 'None';
      })
      .filter(Boolean)
      .join(' | ') ||
    'None';

  return label;
};
