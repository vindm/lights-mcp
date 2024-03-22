import { Control } from 'react-hook-form';

import { ConnectWithFacebookModal } from '#/src/components/adAccount/ConnectWithFacebookModal';
import { ConnectWithLinkedinModal } from '#/src/components/adAccount/ConnectWithLinkedinModal';
import { Platform } from '#/src/constants/Platform';
import {
  AdAccountsCredentialsMap,
  AdModals as AdModalsType
} from '#/src/hooks/useAdAccountConnect';

export interface AdModalProps {
  adCredsMap: AdAccountsCredentialsMap;
  adModals: AdModalsType;
  setAdModal: (platform: Platform, state: boolean) => void;
  control: Control;
}

export default function AdModals({ adCredsMap, adModals, setAdModal, control }: AdModalProps) {
  return (
    <>
      {adModals[Platform.META] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.META, state)}
          adCreds={adCredsMap[Platform.META] ?? {}}
          control={control}
        />
      )}

      {adModals[Platform.LINKEDIN] && (
        <ConnectWithLinkedinModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.LINKEDIN, state)}
          adCreds={adCredsMap[Platform.LINKEDIN] ?? {}}
          control={control}
        />
      )}
    </>
  );
}
