import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';

export const normalizeResponse = (
  res: AdBreakdownResult,
  opts: {
    breakdowns?: (Breakdown | CustomDimension)[] | null;
    adsAccounts?: AdsAccount[];
  }
) => {
  const { adsAccounts, breakdowns } = opts;
  const breakdownNames = getBreakdownsPropertyNames(breakdowns);

  let finalRes = res;

  if (
    adsAccounts &&
    breakdownNames?.every((breakdown) =>
      [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(breakdown as Breakdown)
    )
  ) {
    finalRes = {
      ...finalRes,
      result: finalRes.result.map((item) => {
        const acc = adsAccounts.find(
          (acc) => acc.adsAccountId === item[Breakdown.AD_ACCOUNT_ID]
        ) as AdsAccount;

        const logo = PLATFORM_DECL[acc?.type]?.logo;

        return logo
          ? {
              ...item,
              [Breakdown.THUMBNAIL_URL]: logo
            }
          : item;
      })
    };
  } else if (
    breakdownNames?.every((breakdown) => [Breakdown.PLATFORM].includes(breakdown as Breakdown))
  ) {
    return {
      ...finalRes,
      result: finalRes.result.map((item) => {
        const platform = item[Breakdown.PLATFORM] as Platform;
        const logo = PLATFORM_DECL[platform]?.logo;

        return logo
          ? {
              ...item,
              [Breakdown.THUMBNAIL_URL]: logo
            }
          : item;
      })
    };
  }

  return finalRes;
};
