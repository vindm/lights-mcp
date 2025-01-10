import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const normalizeBreakdownTitle = (props: {
  propertyName: ModelField['propertyName'];
  data: any;
  title?: any;
  adsAccounts?: AdsAccount[];
}) => {
  const { propertyName, data, title, adsAccounts } = props;

  if ([Breakdown.AD_ACCOUNT_NAME, Breakdown.AD_ACCOUNT_ID].includes(propertyName)) {
    return (
      data?.accountName ||
      adsAccounts?.find((item) => item.adsAccountId === data[Breakdown.AD_ACCOUNT_ID])
        ?.adsAccountName
    );
  }

  if ([Breakdown.PLATFORM].includes(propertyName)) {
    const platform = data[Breakdown.PLATFORM] as Platform;
    return PLATFORM_DECL[platform]?.name || title || data[propertyName];
  }

  return title || data[propertyName];
};
