import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { QueryResultItem } from '#/src/types/AdBreakdownResult';
import { getAdBreakdownItemsCountLabel } from './getAdBreakdownItemsCountLabel';

export const AdBreakdownTitle: React.FC<{
  data: QueryResultItem;
  adsAccounts?: AdsAccount[];
  breakdowns: Breakdown[];
}> = (props) => {
  const { data, breakdowns, adsAccounts } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  return (
    <div className={'flex flex-col flex-1 truncate gap-y-0.5'}>
      <span className={'truncate'} data-testid='label'>
        {breakdowns
          ? normalizeBreakdownTitle({
              data,
              adsAccounts,
              keys: breakdowns
            })
          : null}
      </span>
      <span className={'font-normal text-xs text-gray-500'}>
        {breakdowns
          ?.map((breakdown) =>
            breakdown === Breakdown.AD_ACCOUNT_ID
              ? 'Account name'
              : modelFieldsMap?.get(breakdown)?.name
          )
          .join(', ')}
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
