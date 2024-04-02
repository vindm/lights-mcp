'use client';
import React from 'react';
import { Button, classNames } from '#/packages/ui';
import { AdModalProps, AdModals } from '#/src/components/adAccount/AdModals';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import type { AdsAccount } from '#/src/types/Workspace';

type ConnectDataSourcesListProps = {
  className?: string;
  submit: AdModalProps['submit'];
  value?: AdsAccount[];
};

export const ConnectDataSourcesList: React.FC<ConnectDataSourcesListProps> = (props) => {
  const { className, value: connectedAccounts, submit } = props;

  const platformOptions = usePlatformOptions();
  const { adModals, setAdModal, adCredsMap, connect } = useAdAccountConnect({
    source: 'data-sources'
  });

  return (
    <>
      <AdModals
        adModals={adModals}
        adCredsMap={adCredsMap}
        setAdModal={setAdModal}
        submit={submit}
        connect={connect}
        connectedAccounts={connectedAccounts}
      />

      <div className={classNames('flex flex-1 w-full', className)} aria-label='Sidebar'>
        <ul
          role='list'
          className='flex flex-col w-full bg-white rounded divide-primary-1 divide-y-2'
        >
          {platformOptions.map((item) => {
            return (
              <li
                key={item.value}
                className={classNames(
                  'relative flex items-center w-full gap-x-3 p-4',
                  !item.disabled && 'hover:bg-neutral-2'
                )}
              >
                <img src={item.imgSrc} className={'h-6 w-6'} />
                <div className={'flex flex-1 gap-x-1'}>
                  <span
                    className={'text-sm text-gray-900 font-semibold text-center tracking-wider'}
                  >
                    {item.label}
                  </span>
                </div>

                <div className={'flex gap-x-2 items-center '}>
                  {item.disabled ? (
                    <span className={'text-gray-500 italic'}>Coming soon</span>
                  ) : (
                    <Button
                      clickArea
                      size={'sm'}
                      justify={'center'}
                      isDisabled={item.disabled}
                      color={'secondary'}
                      onClick={() => connect(item.value)}
                    >
                      Connect
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
