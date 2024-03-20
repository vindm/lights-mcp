'use client';
import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import { classNames, Dropdown, DropdownMenu, IMenuItem } from '#/packages/ui';
import { platformOptions } from '#/src/constants/PlatformOptions';
import fbLoginConfig from '../../config/fbLoginConfig';
import { ConnectWithFacebookModal } from './ConnectWithFacebookModal';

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

export const AdAccountDropdown = (props) => {
  const { control, ...rest } = props;

  const [dropOpen, setDropOpen] = useState(false);
  const [adModals, setAdModals] = useState<AdModals>({});
  const setAdModal = (key: Platform, value: boolean) =>
    setAdModals((prev) => ({ ...prev, [key]: value }));

  const [accessTokens, setAccessTokens] = useState<AdAccessToken>({});
  const setAccessToken = (key: Platform, value: string) =>
    setAccessTokens((prev) => ({ ...prev, [key]: value }));

  const options: IMenuItem[] = platformOptions.map((item) => {
    return {
      id: item.value,
      label: (
        <div
          className={classNames(
            'flex items-center gap-x-4 w-full',
            item.disabled ? 'opacity-50' : ''
          )}
        >
          <div className={'flex flex-1'}>{item.label}</div>
          {item.disabled ? <span className={'text-gray-500 italic'}>Coming soon</span> : null}
        </div>
      ),
      icon: (
        <img
          src={item.imgSrc}
          className={classNames(
            'text-gray-400 group-hover:text-indigo-600',
            'h-5 w-5 shrink-0',
            item.disabled ? 'opacity-50' : ''
          )}
          aria-hidden='true'
        />
      ),
      buttonProps: { isStatic: item.disabled },
      onClick:
        item.value === 'META'
          ? (e) => {
              e.preventDefault();
              FB.login(
                function (response: FacebookData) {
                  if (response.status === 'connected') {
                    setAdModal('META', true);
                    setAccessToken('META', response.authResponse.accessToken);
                    console.log('Logged in.');
                  } else {
                    console.log('Not logged in.');
                  }
                },
                { scope: fbLoginConfig.scope } /*fbLoginConfig*/
              );
              setDropOpen(false);
            }
          : null
    };
  });

  return (
    <>
      {adModals['META'] && (
        <ConnectWithFacebookModal
          show={true}
          setOpen={(state: boolean) => setAdModal('META', state)}
          accessToken={accessTokens['META']}
          control={control}
        />
      )}
      <Dropdown
        label={'Add accounts'}
        icon={PlusIcon}
        open={dropOpen}
        useButtonWidth
        onOpenChange={setDropOpen}
        {...rest}
      >
        <DropdownMenu items={options} />
      </Dropdown>
    </>
  );
};
