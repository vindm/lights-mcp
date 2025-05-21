import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { setAdsAccountId } from '../setAdsAccountId';

describe('setAdsAccountId', () => {
  const mockModelData: AdBreakdownSpecs = {
    config: {
      adsAccountIds: ['old-account-1']
      // ... other config properties would go here
    }
    // ... other AdBreakdownSpecs properties would go here
  };

  it('should update adsAccountIds in the model config', () => {
    const newAdsAccountIds = ['new-account-1', 'new-account-2'];

    const result = setAdsAccountId(mockModelData, newAdsAccountIds, {});

    expect(result.config.adsAccountIds).toEqual(newAdsAccountIds);
    expect(result).not.toBe(mockModelData); // Ensures new object is returned
  });

  it('should preserve other model data properties', () => {
    const newAdsAccountIds = ['new-account-1'];
    const modelDataWithExtra = {
      ...mockModelData,
      extraProperty: 'value'
    };

    const result = setAdsAccountId(modelDataWithExtra, newAdsAccountIds, {});

    expect(result.extraProperty).toBe('value');
    expect(result.config.adsAccountIds).toEqual(newAdsAccountIds);
  });

  it('should call onAccountChange callback and merge returned config', () => {
    const newAdsAccountIds = ['new-account-1'];
    const mockCallback = jest.fn().mockReturnValue({
      additionalConfig: 'value'
    });

    const result = setAdsAccountId(mockModelData, newAdsAccountIds, {
      onAccountChange: mockCallback
    });

    expect(mockCallback).toHaveBeenCalledWith({ adsAccountIds: newAdsAccountIds });
    expect(result.config).toEqual({
      ...mockModelData.config,
      adsAccountIds: newAdsAccountIds,
      additionalConfig: 'value'
    });
  });

  it('should handle undefined onAccountChange callback', () => {
    const newAdsAccountIds = ['new-account-1'];

    const result = setAdsAccountId(mockModelData, newAdsAccountIds, {
      modelFiledsMap: {} // Only providing modelFiledsMap
    });

    expect(result.config.adsAccountIds).toEqual(newAdsAccountIds);
    expect(result.config).toEqual({
      ...mockModelData.config,
      adsAccountIds: newAdsAccountIds
    });
  });
});
