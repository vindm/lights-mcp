'use client';
import { useMemo } from 'react';

import { Button, classNames } from '#/packages/ui';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import AdModals from '#/src/components/adAccount/AdModals';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

type AdAccountListControllerProps = {
  className?: string;
  control: any;
  value?: Array<any>;
};

export function AdAccountGridController(props: AdAccountListControllerProps) {
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const platformOptions = usePlatformOptions();

  const { adModals, setAdModal, adCredsMap, connect } = useAdAccountConnect();

  const adAccounts = useMemo(
    () =>
      platformOptions.map((item) => ({
        name: item.label,
        key: item.value,
        icon: item.imgSrc,
        disabled: item.disabled
      })),
    [platformOptions]
  );

  return (
    <>
      <AdModals
        adCredsMap={adCredsMap}
        adModals={adModals}
        setAdModal={setAdModal}
        control={props.control}
        connect={connect}
      />

      <div className={classNames('flex flex-1 w-full', props.className)} aria-label='Sidebar'>
        <ul
          role='list'
          className='flex flex-col w-full bg-white rounded divide-primary-1 divide-y-2'
        >
          {adAccounts.map((item) => {
            const connected = (props.value || []).find((it) => it.type == item.key);
            const imported =
              connected && workAdAccountImportQuery?.data?.find((it) => it.id === connected.id);

            return (
              <li
                key={item.name}
                className={classNames(
                  'relative flex items-center w-full gap-x-2 p-4',
                  // 'border border-neutral-2',
                  // item.disabled ? 'opacity-50' : '',
                  !item.disabled && 'hover:bg-neutral-2'
                  // connected ? 'bg-gray-100' : ''
                )}
              >
                <img src={item.icon} className={'h-6 w-6'} />
                <div className={'flex flex-1 gap-x-1'}>
                  <span
                    className={'text-sm text-gray-900 font-semibold text-center tracking-wider'}
                  >
                    {item.name.toUpperCase()}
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
                      onClick={() => connect(item.key)}
                    >
                      Connect
                    </Button>
                  )}
                </div>

                {/*{false && connected ? (*/}
                {/*  <div>*/}
                {/*    <span*/}
                {/*      className='h-[38px] flex gap-x-2 items-center font-semibold'*/}
                {/*      aria-hidden='true'*/}
                {/*    >*/}
                {/*      <CheckCircleIcon className={'w-6 h-6 text-green-400'} />*/}
                {/*      <div className={'flex flex-col'}>*/}
                {/*        <span>{connected.adsAccountName}</span>*/}
                {/*        <span className={'text-xs text-gray-500'}>{connected.adsAccountId}</span>*/}
                {/*      </div>*/}
                {/*    </span>*/}
                {/*  </div>*/}
                {/*) : (*/}
                {/*  <Button*/}
                {/*    clickArea*/}
                {/*    size={'sm'}*/}
                {/*    justify={'center'}*/}
                {/*    isDisabled={item.disabled}*/}
                {/*    color={'secondary'}*/}
                {/*    onClick={item.onClick}*/}
                {/*  >*/}
                {/*    Connect*/}
                {/*  </Button>*/}
                {/*)}*/}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
