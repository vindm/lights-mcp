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

  it('should return original response when no options provided', () => {
    const result = normalizeResponse(mockResponse, { keepEmpty: false });
    expect(result).toEqual(mockResponse);
  });

  it('should filter empty breakdown values when keepEmpty is false', () => {
    const response = {
      result: [
        { [Breakdown.AD_ACCOUNT_ID]: '123', value: 100 },
        { [Breakdown.AD_ACCOUNT_ID]: '', value: 200 }
      ]
    };

    const result = normalizeResponse(response, {
      breakdowns: [Breakdown.AD_ACCOUNT_ID],
      keepEmpty: false
    });

    expect(result.result).toHaveLength(1);
    expect(result.result[0]).toEqual({ [Breakdown.AD_ACCOUNT_ID]: '123', value: 100 });
  });

  it('should keep empty values when keepEmpty is true', () => {
    const response = {
      result: [
        { [Breakdown.AD_ACCOUNT_ID]: '123', value: 100 },
        { [Breakdown.AD_ACCOUNT_ID]: '', value: 200 }
      ]
    };

    const result = normalizeResponse(response, {
      breakdowns: [Breakdown.AD_ACCOUNT_ID],
      keepEmpty: true
    });

    expect(result.result).toHaveLength(2);
  });

  it('should add thumbnail URLs for ad account breakdowns', () => {
    const result = normalizeResponse(mockResponse, {
      breakdowns: [Breakdown.AD_ACCOUNT_ID],
      adsAccounts: mockAdsAccounts,
      keepEmpty: false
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
      breakdowns: [Breakdown.PLATFORM],
      keepEmpty: false
    });

    expect(result.result[0][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.META].logo);
    expect(result.result[1][Breakdown.THUMBNAIL_URL]).toBe(PLATFORM_DECL[Platform.LINKEDIN].logo);
  });
});
