import React, { forwardRef, useCallback } from 'react';
import { Key } from 'react-aria-components';
import { AdAccountSelector } from '#/packages/ads-account/components/AdAccountSelector';
import { Platform } from '#/packages/ads-account/constants/Platform';
import {
  useWorkspaceLatestSelectedAdsAccountId,
  useWorkspaceLatestSelectedAdsAccountIds
} from '#/packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { DropdownProps } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const AdAccountSelect = forwardRef<
  HTMLButtonElement,
  {
    adsAccounts?: AdsAccount[];
    value?: AdsAccount['id'][];
    onChange: (value: Key[]) => void;
  } & Omit<DropdownProps, 'options' | 'children'>
>((props, ref) => {
  const analytics = useAnalytics();
  const [workspace] = useWorkspace();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();

  const { adsAccounts = workspace?.adsAccount, onChange, ...rest } = props;

  const setLatestSelectedAdsAccountId = useWorkspaceLatestSelectedAdsAccountId();
  const setLatestSelectedAdsAccountIds = useWorkspaceLatestSelectedAdsAccountIds();

  const handleChange = useCallback(
    (adsAccountIds: Key[]) => {
      adsAccountIds = Array.from(adsAccountIds) as string[];
      onChange(adsAccountIds as string[]);
      setLatestSelectedAdsAccountId(adsAccountIds[0] as string);
      setLatestSelectedAdsAccountIds(adsAccountIds as string[]);

      analytics.track('ad-accounts.use', {
        isMultiple: adsAccountIds.length > 1,
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        isMeta: adsAccountIds.some(
          (adsAccountId) =>
            adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.META
        ),
        isTikTok: adsAccountIds.some(
          (adsAccountId) =>
            adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.TIKTOK
        ),
        isLinkedIn: adsAccountIds.some(
          (adsAccountId) =>
            adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.LINKEDIN
        ),
        isGoogle: adsAccountIds.some(
          (adsAccountId) =>
            adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.GOOGLE_ADS
        )
      });
    },
    [
      onChange,
      setLatestSelectedAdsAccountId,
      setLatestSelectedAdsAccountIds,
      analytics,
      subscription?.type,
      subscription?.status,
      adsAccounts
    ]
  );

  const withMultipleSelection = subscription?.flags.multiAccount;

  const onMultipleSwitch = ({
    isSelected,
    setMultiple,
    onOpenChange
  }: {
    isSelected: boolean;
    setMultiple: (isSelected: boolean) => void;
    onOpenChange: (isOpen: boolean) => void;
  }) => {
    if (!withMultipleSelection) {
      paywallTrigger(PAYWALL_TYPE.MULTI_ACCOUNT);

      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.MULTI_ACCOUNT
      });

      onOpenChange(false);
      return;
    }

    setMultiple(isSelected);
  };

  return (
    <AdAccountSelector
      {...rest}
      adsAccounts={adsAccounts}
      onChange={handleChange}
      onMultipleSwitch={onMultipleSwitch}
      ref={ref}
    />
  );
});
