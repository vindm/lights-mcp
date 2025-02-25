'use client';

import React, { useMemo } from 'react';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/packages/ads-account/components/ConnectAdAccountsModal';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { AdsAccount } from '../types/AdsAccount';

export type ConnectYouTubeAdAccountRequest = Omit<
  WorkspaceAdAccountRequest,
  'type' | 'accessToken'
>;

interface ConnectWithYouTubeModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  connectedAccounts?: AdsAccount[];
  fetchedAdAccounts?: WorkspaceAdAccountRequest[];
}

export function ConnectWithYouTubeModal(props: ConnectWithYouTubeModalProps) {
  const { connectedAccounts, fetchedAdAccounts, ...rest } = props;

  const adAccounts = useMemo<WorkspaceAdAccountRequest[]>(() => {
    return (
      fetchedAdAccounts?.filter(
        (account) =>
          !connectedAccounts?.some(
            (connectedAccount) => connectedAccount.adsAccountId === account.accountId
          )
      ) || []
    );
  }, [connectedAccounts, fetchedAdAccounts]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with YouTube'}
      adAccounts={adAccounts}
      platform={Platform.GOOGLE_ADS}
      {...rest}
    />
  );
}
