import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { getAdBreakdownItemsCountLabel } from './getAdBreakdownItemsCountLabel';

export const AdBreakdownTitle: React.FC<{
  data: any;
  adsAccounts?: AdsAccount[];
  breakDownField?: ModelField;
}> = (props) => {
  const { data, adsAccounts, breakDownField } = props;

  return (
    <div className={'flex flex-col flex-1 truncate gap-y-0.5'}>
      <span className={'truncate'} data-testid='label'>
        {breakDownField?.propertyName
          ? normalizeBreakdownTitle({
              data,
              adsAccounts,
              propertyName: breakDownField?.propertyName
            })
          : null}
      </span>
      <span className={'font-normal text-xs text-gray-500'}>
        {breakDownField?.propertyName === Breakdown.AD_ACCOUNT_ID
          ? 'Account name'
          : breakDownField?.name}
        {data?.countAdId > 1 ? (
          <span>
            {' | '}
            {getAdBreakdownItemsCountLabel(data)}
          </span>
        ) : null}
      </span>
    </div>
  );
};
