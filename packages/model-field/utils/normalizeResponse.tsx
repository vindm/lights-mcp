import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const normalizeResponse = (
  res: AdBreakdownResult,
  opts: { breakdowns?: Breakdown[] | null; adsAccounts?: AdsAccount[]; keepEmpty: boolean }
) => {
  const { adsAccounts, breakdowns, keepEmpty = false } = opts;

  let finalRes = res;

  if (!keepEmpty && breakdowns) {
    finalRes = {
      ...finalRes,
      result: finalRes.result.filter((datum) => breakdowns?.some((breakdown) => datum[breakdown]))
    };
  }

  if (
    adsAccounts &&
    breakdowns?.every((breakdown) =>
      [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(breakdown)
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
  } else if (breakdowns?.every((breakdown) => [Breakdown.PLATFORM].includes(breakdown))) {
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
