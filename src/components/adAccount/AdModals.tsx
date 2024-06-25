import React from 'react';
import { ConnectAdAccountRequest } from '#/src/api/workspace';
import { ConnectWithFacebookModal } from '#/src/components/adAccount/ConnectWithFacebookModal';
import { ConnectWithLinkedinModal } from '#/src/components/adAccount/ConnectWithLinkedinModal';
import { ConnectWithTiktokModal } from '#/src/components/adAccount/ConnectWithTiktokModal';
import { Platform } from '#/src/constants/Platform';
import {
  AdAccountsCredentialsMap,
  AdModals as AdModalsType
} from '#/src/hooks/useAdAccountConnect';
import { AdsAccount } from '#/src/types/AdsAccount';

export interface AdModalProps {
  adModals: AdModalsType;
  adCredsMap: AdAccountsCredentialsMap;
  connectedAccounts?: AdsAccount[];
  setAdModal: (platform: Platform, state: boolean) => void;
  connect: (platform: Platform) => void;
  submit: (adAccounts: ConnectAdAccountRequest[]) => Promise<void>;
}

export const AdModals: React.FC<AdModalProps> = ({
  adCredsMap,
  adModals,
  setAdModal,
  submit,
  connectedAccounts,
  connect
}) => {
  const handleSubmit = (adAccounts: ConnectAdAccountRequest[]) => {
    const finalValue: ConnectAdAccountRequest[] = adAccounts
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
        />
      )}

      {adModals[Platform.LINKEDIN] && (
        <ConnectWithLinkedinModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.LINKEDIN, state)}
          adCreds={adCredsMap[Platform.LINKEDIN] ?? {}}
          reconnect={() => connect(Platform.LINKEDIN)}
          submit={handleSubmit}
        />
      )}

      {adModals[Platform.TIKTOK] && (
        <ConnectWithTiktokModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.TIKTOK, state)}
          adCreds={adCredsMap[Platform.TIKTOK] ?? {}}
          reconnect={() => connect(Platform.TIKTOK)}
          submit={handleSubmit}
        />
      )}
    </>
  );
};

export default AdModals;
