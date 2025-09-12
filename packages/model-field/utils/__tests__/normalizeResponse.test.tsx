import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { normalizeResponse } from '../normalizeResponse';

describe('normalizeResponse', () => {
  const mockResponse = {
    result: [
      { [Breakdown.AD_ACCOUNT_ID]: '123', value: 100 },
      { [Breakdown.AD_ACCOUNT_ID]: '456', value: 200 }
    ]
  };

  const mockAdsAccounts = [
    { adsAccountId: '123', type: Platform.META },
    { adsAccountId: '456', type: Platform.LINKEDIN }
  ];

  it('should add thumbnail URLs for ad account breakdowns', () => {
    const result = normalizeResponse(mockResponse, {
      breakdowns: [Breakdown.AD_ACCOUNT_ID],
      adsAccounts: mockAdsAccounts
    });

    expect(result.result[0][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.META].logo);
    expect(result.result[1][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.LINKEDIN].logo);
  });

  it('should add thumbnail URLs for platform breakdowns', () => {
    const platformResponse = {
      result: [
        { [Breakdown.PLATFORM]: Platform.META, value: 100 },
        { [Breakdown.PLATFORM]: Platform.LINKEDIN, value: 200 }
      ]
    };

    const result = normalizeResponse(platformResponse, {
      breakdowns: [Breakdown.PLATFORM]
    });

    expect(result.result[0][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.META].logo);
    expect(result.result[1][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.LINKEDIN].logo);
  });
});
