import { Platform } from '#/packages/ads-account/constants/Platform';
import { Breakdown } from '../../types/Breakdown';
import { normalizeBreakdownTitle } from '../normalizeBreakdownTitle';

describe('normalizeBreakdownTitle', () => {
  it('should handle ad account breakdown', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.AD_ACCOUNT_NAME],
      data: { accountName: 'Test Account' },
      adsAccounts: []
    });
    expect(result).toBe('Test Account');
  });

  it('should find ad account name from adsAccounts array', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.AD_ACCOUNT_ID],
      data: { [Breakdown.AD_ACCOUNT_ID]: '123' },
      adsAccounts: [{ adsAccountId: '123', adsAccountName: 'Found Account' }]
    });
    expect(result).toBe('Found Account');
  });

  it('should handle platform breakdown', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.PLATFORM],
      data: { [Breakdown.PLATFORM]: Platform.META }
    });
    expect(result).toBe('Meta');
  });

  it('should handle all supported platforms', () => {
    const platforms = [
      { platform: Platform.META, expected: 'Meta' },
      { platform: Platform.TIKTOK, expected: 'TikTok' },
      { platform: Platform.LINKEDIN, expected: 'LinkedIn' },
      { platform: Platform.GOOGLE_ADS, expected: 'YouTube' }
    ];

    platforms.forEach(({ platform, expected }) => {
      const result = normalizeBreakdownTitle({
        keys: [Breakdown.PLATFORM],
        data: { [Breakdown.PLATFORM]: platform }
      });
      expect(result).toBe(expected);
    });
  });

  it('should handle asset type breakdown', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.ASSET_TYPE],
      data: { [Breakdown.ASSET_TYPE]: 'VIDEO' }
    });
    expect(result).toBe('Video');
  });

  it('should handle call to action type breakdown', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.CALL_TO_ACTION_TYPE],
      data: { [Breakdown.CALL_TO_ACTION_TYPE]: 'INSTALL_MOBILE_APP' }
    });
    expect(result).toBe('Install mobile app');
  });

  it('should join multiple breakdowns with pipe separator', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.ASSET_TYPE, Breakdown.PLATFORM],
      data: {
        [Breakdown.ASSET_TYPE]: 'IMAGE',
        [Breakdown.PLATFORM]: Platform.META
      }
    });
    expect(result).toBe('Image | Meta');
  });

  it('should return "None" for missing data', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.ASSET_TYPE],
      data: {}
    });
    expect(result).toBe('None');
  });

  it('should use provided title if available', () => {
    const result = normalizeBreakdownTitle({
      keys: [Breakdown.PLATFORM],
      data: { [Breakdown.PLATFORM]: Platform.META },
      title: 'Custom Title'
    });
    expect(result).toBe('Custom Title');
  });
});
