import { PLATFORM_DECL } from '#/packages/ads-account/constants/Platform';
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
  }

  return res;
};
