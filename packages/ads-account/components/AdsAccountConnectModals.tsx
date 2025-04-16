import React from 'react';
import { ConnectWithFacebookModal } from '#/packages/ads-account/components/ConnectWithFacebookModal';
import { ConnectWithLinkedinModal } from '#/packages/ads-account/components/ConnectWithLinkedinModal';
import { ConnectWithTiktokModal } from '#/packages/ads-account/components/ConnectWithTiktokModal';
import { Platform } from '#/packages/ads-account/constants/Platform';
import {
  AdAccountsCredentialsMap,
  AdModals as AdModalsType
} from '#/packages/ads-account/hooks/useAdAccountConnect';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { ConnectWithYouTubeModal } from './ConnectWithYouTubeModal';

export interface AdModalProps {
  adModals: AdModalsType;
  adCredsMap: AdAccountsCredentialsMap;
  connectedAccounts?: AdsAccount[];
  fetchedAdAccounts?: WorkspaceAdAccountRequest[];
  setAdModal: (platform: Platform, state: boolean) => void;
  connect: (platform: Platform) => void;
  submit: (adAccounts: WorkspaceAdAccountRequest[]) => Promise<void>;
}

export const AdsAccountConnectModals: React.FC<AdModalProps> = ({
  adCredsMap,
  adModals,
  setAdModal,
  submit,
  connectedAccounts,
  connect,
  fetchedAdAccounts
}) => {
  const handleSubmit = (adAccounts: WorkspaceAdAccountRequest[]) => {
    const finalValue: WorkspaceAdAccountRequest[] = adAccounts
      .filter((adAccount) =>
        (connectedAccounts || []).every(
          (connectedAccount) => connectedAccount.adsAccountId !== adAccount.accountId
        )
      )
      .map((adAccount) => ({
        type: adAccount.type,
        name: adAccount.name,
        currency: adAccount.currency,
        accountId: adAccount.accountId,
        loginAccountId: adAccount.loginAccountId,
        accessToken: adAccount.accessToken,
        refreshToken: adAccount.refreshToken
      }));

    return submit(finalValue);
  };

  return (
    <>
      {adModals[Platform.META] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.META, state)}
          adCreds={adCredsMap[Platform.META] ?? {}}
          reconnect={() => connect(Platform.META)}
          submit={handleSubmit}
          connectedAccounts={connectedAccounts}
        />
      )}

      {adModals[Platform.LINKEDIN] && (
        <ConnectWithLinkedinModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.LINKEDIN, state)}
          adCreds={adCredsMap[Platform.LINKEDIN] ?? {}}
          reconnect={() => connect(Platform.LINKEDIN)}
          submit={handleSubmit}
          connectedAccounts={connectedAccounts}
        />
      )}

      {adModals[Platform.TIKTOK] && (
        <ConnectWithTiktokModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.TIKTOK, state)}
          adCreds={adCredsMap[Platform.TIKTOK] ?? {}}
          reconnect={() => connect(Platform.TIKTOK)}
          submit={handleSubmit}
          connectedAccounts={connectedAccounts}
        />
      )}

      {adModals[Platform.GOOGLE_ADS] && (
        <ConnectWithYouTubeModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.GOOGLE_ADS, state)}
          reconnect={() => connect(Platform.GOOGLE_ADS)}
          submit={handleSubmit}
          connectedAccounts={connectedAccounts}
          fetchedAdAccounts={fetchedAdAccounts}
        />
      )}
    </>
  );
};

export default AdsAccountConnectModals;
