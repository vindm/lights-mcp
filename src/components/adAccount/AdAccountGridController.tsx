'use client';
import { useCallback, useState } from 'react';
import fbLoginConfig from '../../config/fbLoginConfig';
import metaIcon from '../../assets/meta.svg';
import tiktokIcon from '../../assets/tiktok.svg';
import { ConnectWithFacebookModal } from './ConnectWithFacebookModal';
import { classNames } from '../../utils/classNames';
import Button from '#/src/components/Button';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';

declare const FB: any;

type Platform = 'META' | 'TIKTOK';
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

  const fbLogin = useCallback((e) => {
    e.preventDefault();
    FB.login(function (response: FacebookData) {
      if (response.status === 'connected') {
        setAdModal('META', true);
        setAccessToken('META', response.authResponse.accessToken);
        console.log('Logged in.');
      } else {
        console.log('Not logged in.');
      }
    }, fbLoginConfig);
  }, []);

  const adAccounts = [
    { name: 'Meta', key: 'META', icon: metaIcon.src, onClick: fbLogin },
    {
      name: 'Tiktok',
      key: 'TIKTOK',
      icon: tiktokIcon.src,
      onClick: () => setAdModal('TIKTOK', true),
      disabled: true
    }
  ];

  return (
    <>
      {adModals['META'] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal('META', state)}
          accessToken={accessTokens['META']}
          control={props.control}
        />
      )}

      <div className={classNames('flex flex-1', props.className)} aria-label='Sidebar'>
        <ul role='list' className='flex gap-4'>
          {adAccounts.map((item) => {
            const connected = (props.value || []).find((it) => it.type == item.key);
            const imported =
              connected && workAdAccountImportQuery?.data.find((it) => it.id === connected.id);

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
