import { Control } from 'react-hook-form';

import { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
import { ConnectWithFacebookModal } from '#/src/components/adAccount/ConnectWithFacebookModal';
import { ConnectWithLinkedinModal } from '#/src/components/adAccount/ConnectWithLinkedinModal';
import { ConnectWithTiktokModal } from '#/src/components/adAccount/ConnectWithTiktokModal';
import { Platform } from '#/src/constants/Platform';
import {
  AdAccountsCredentialsMap,
  AdModals as AdModalsType
} from '#/src/hooks/useAdAccountConnect';
import { AdsAccount } from '#/src/types/Workspace';

export interface AdModalProps {
  adCredsMap: AdAccountsCredentialsMap;
  adModals: AdModalsType;
  setAdModal: (platform: Platform, state: boolean) => void;
  control: Control<{ adAccounts: any }, any>;
  connectedAccounts?: AdsAccount[];
  connect: (platform: Platform) => void;
}

export default function AdModals({
  adCredsMap,
  adModals,
  setAdModal,
  control,
  connectedAccounts,
  connect
}: AdModalProps) {
  const prepare = (platform: string, adAccounts: AdAccount[]) => {
    return [
      ...(connectedAccounts || []).filter(
        (connectedAccount) =>
          connectedAccount.type !== platform ||
          (connectedAccount.userId &&
            adAccounts.every((adAccount) => connectedAccount.userId !== adAccount.userId))
      ),
      ...adAccounts
    ];
  };

  return (
    <>
      {adModals[Platform.META] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.META, state)}
          adCreds={adCredsMap[Platform.META] ?? {}}
          control={control}
          prepare={(val) => prepare(Platform.META, val)}
          reconnect={() => connect(Platform.META)}
        />
      )}

      {adModals[Platform.LINKEDIN] && (
        <ConnectWithLinkedinModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.LINKEDIN, state)}
          adCreds={adCredsMap[Platform.LINKEDIN] ?? {}}
          control={control}
          prepare={(val) => prepare('LINKEDIN_ADS', val)}
          reconnect={() => connect(Platform.LINKEDIN)}
        />
      )}

      {adModals[Platform.TIKTOK] && (
        <ConnectWithTiktokModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.TIKTOK, state)}
          adCreds={adCredsMap[Platform.TIKTOK] ?? {}}
          control={control}
          prepare={(val) => prepare('TIKTOK_ADS', val)}
          reconnect={() => connect(Platform.TIKTOK)}
        />
      )}
    </>
  );
}
