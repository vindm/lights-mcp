import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const normalizeResponse = (
  res: AdBreakdownResult,
  opts: { breakdown?: Breakdown | null; adsAccounts?: AdsAccount[] }
) => {
  const { adsAccounts, breakdown } = opts;

  if (adsAccounts && breakdown && [Breakdown.AD_ACCOUNT_ID].includes(breakdown)) {
    return {
      ...res,
      result: res.result.map((item) => {
        const acc = adsAccounts.find((acc) => acc.adsAccountId === item[Breakdown.AD_ACCOUNT_ID]);

        return acc
          ? {
              ...item,
              [Breakdown.THUMBNAIL_URL]: PLATFORM_DECL[acc?.type].logo
            }
          : item;
      })
    };
  } else if (breakdown && [Breakdown.PLATFORM].includes(breakdown)) {
    return {
      ...res,
      result: res.result.map((item) => {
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

  return res;
};
