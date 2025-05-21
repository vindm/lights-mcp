import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { QueryResultItem } from '#/packages/answer/types/AdBreakdownResult';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { getAdBreakdownItemsCountLabel } from './getAdBreakdownItemsCountLabel';

export const AdBreakdownTitle: React.FC<{
  data: QueryResultItem;
  columns: AdBreakdownSpecsColumn[];
  adsAccounts?: AdsAccount[];
  breakdowns: (Breakdown | CustomDimension)[];
}> = (props) => {
  const { data, breakdowns, columns, adsAccounts } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);
  const { data: customBreakdowns } = useCustomBreakdownQuery();

  const finalBreakdowns = breakdowns?.map(
    (breakdown) =>
      columns.find((c) => c.customBreakdown && c.propertyName === breakdown) || breakdown
  );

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
        {finalBreakdowns
          ?.map((breakdown) =>
            getGroupingLabel(
              typeof breakdown === 'string' ? modelFieldsMap?.get(breakdown) : breakdown,
              {
                customBreakdowns
              }
            )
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
