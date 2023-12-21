'use client';
import { useMemo, useState } from 'react';
import { ConnectWithFacebookModal } from './ConnectWithFacebookModal';
import classNames from '#/src/utils/classNames';
import Button from '#/src/components/Button';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { platformOptions } from '#/src/constants/PlatformOptions';
import fbLoginConfig from '#/src/config/fbLoginConfig';

declare const FB: any;

type Platform = 'META' | 'TIKTOK' | 'LINKEDIN' | 'YOUTUBE';
interface AdModals {
  META?: boolean;
  TIKTOK?: boolean;
}
interface AdAccessToken {
  META?: string;
  TIKTOK?: string;
}

type AdAccountListControllerProps = {
  className?: string;
  control: any;
  value?: Array<any>;
};

type FacebookData = {
  authResponse: {
    accessToken: string;
    userID: string;
    expiresIn: number;
    signedRequest: string;
    graphDomain: string;
    data_access_expiration_time: number;
  };
  status: 'connected' | 'not_authorized' | 'unknown';
};

export function AdAccountGridController(props: AdAccountListControllerProps) {
  const [adModals, setAdModals] = useState<AdModals>({});
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  const setAdModal = (key: Platform, value: boolean) =>
    setAdModals((prev) => ({ ...prev, [key]: value }));
  const [accessTokens, setAccessTokens] = useState<AdAccessToken>({});
  const setAccessToken = (key: Platform, value: string) =>
    setAccessTokens((prev) => ({ ...prev, [key]: value }));

  const adAccounts = useMemo(
    () =>
      platformOptions.map((item) => ({
        name: item.label,
        key: item.value,
        icon: item.imgSrc,
        disabled: item.disabled,
        onClick:
          item.value === 'META'
            ? (e) => {
                e.preventDefault();
                FB.login(
                  function (response: FacebookData) {
                    if (response.status === 'connected') {
                      setAdModal(item.value, true);
                      setAccessToken(item.value, response.authResponse.accessToken);
                      console.log('Logged in.');
                    } else {
                      console.log('Not logged in.');
                    }
                  },
                  { scope: fbLoginConfig.scope } /*fbLoginConfig*/
                );
              }
            : null
      })),
    []
  );

  return (
    <>
      {adModals['META'] ||
        (1 && (
          <ConnectWithFacebookModal
            show={true}
            setOpen={(state: boolean) => setAdModal('META', state)}
            accessToken={accessTokens['META']}
            control={props.control}
          />
        ))}

      <div className={classNames('flex flex-1', props.className)} aria-label='Sidebar'>
        <ul role='list' className='flex gap-4'>
          {adAccounts.map((item) => {
            const connected = (props.value || []).find((it) => it.type == item.key);
            const imported =
              connected && workAdAccountImportQuery?.data?.find((it) => it.id === connected.id);

            console.log(props.value, imported);

            return (
              <li
                key={item.name}
                className={classNames(
                  'border border-neutral-2 relative flex flex-col justify-center items-center rounded w-[250px] p-6',
                  // item.disabled ? 'opacity-50' : '',
                  !item.disabled && !connected ? 'hover:bg-neutral-2' : '',
                  connected ? 'bg-gray-100' : ''
                )}
              >
                <img src={item.icon} className={'h-12 w-12 mt-3 mb-1'} />
                <div className={'flex flex-col h-[76px]'}>
                  <span className={'text-lg text-gray-900 font-bold text-center tracking-wider'}>
                    {item.name.toUpperCase()}
                  </span>
                  {item.disabled ? (
                    <span className={'text-gray-500 italic'}>Coming soon</span>
                  ) : null}
                </div>

                {connected ? (
                  <div>
                    <span
                      className='h-[38px] flex gap-x-2 items-center font-semibold'
                      aria-hidden='true'
                    >
                      <CheckCircleIcon className={'w-6 h-6 text-green-400'} />
                      <div className={'flex flex-col'}>
                        <span>{connected.adsAccountName}</span>
                        <span className={'text-xs text-gray-500'}>{connected.adsAccountId}</span>
                      </div>
                    </span>
                  </div>
                ) : (
                  <Button
                    clickArea
                    wFull
                    size={'lg'}
                    isDisabled={item.disabled}
                    color={'primary'}
                    onClick={item.onClick}
                  >
                    Connect
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
