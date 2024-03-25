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
  connect: (platform: Platform) => void;
}

export default function AdModals({
  adCredsMap,
  adModals,
  setAdModal,
  control,
  connect
}: AdModalProps) {
  return (
    <>
      {adModals[Platform.META] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.META, state)}
          adCreds={adCredsMap[Platform.META] ?? {}}
          control={control}
          reconnect={() => connect(Platform.META)}
        />
      )}

      {adModals[Platform.LINKEDIN] && (
        <ConnectWithLinkedinModal
          show={true}
          setOpen={(state: boolean) => setAdModal(Platform.LINKEDIN, state)}
          adCreds={adCredsMap[Platform.LINKEDIN] ?? {}}
          control={control}
          reconnect={() => connect(Platform.LINKEDIN)}
        />
      )}
    </>
  );
}
