import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const normalizeBreakdownTitle = (props: {
  propertyName: ModelField['propertyName'];
  data: any;
  title?: any;
  adsAccounts?: AdsAccount[];
}) => {
  const { propertyName, data, title = data[propertyName], adsAccounts } = props;

  return (
    ([Breakdown.AD_ACCOUNT_NAME, Breakdown.AD_ACCOUNT_ID].includes(propertyName) &&
      adsAccounts?.find((acc) => acc.adsAccountId === data[Breakdown.AD_ACCOUNT_ID])
        ?.adsAccountName) ||
    title
  );
};
