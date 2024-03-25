'use client';
import { useMemo } from 'react';

import { IMenuItem, Menu, classNames } from '#/packages/ui';
import AdModals from '#/src/components/adAccount/AdModals';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

type AdAccountListControllerProps = {
  className?: string;
  control: any;
  value?: Array<any>;
};

export function AdAccountListController(props: AdAccountListControllerProps) {
  const platformOptions = usePlatformOptions();
  const { adModals, setAdModal, adCredsMap, connect } = useAdAccountConnect();

  const adAccounts = useMemo(
    () =>
      platformOptions.map((item) => ({
        name: item.label,
        key: item.value,
        icon: item.imgSrc,
        disabled: item.disabled,
        onClick: () => connect(item.value)
      })),
    [connect, platformOptions]
  );

  const options: IMenuItem[] = useMemo(() => {
    return adAccounts.map((item) => {
      const connected = (props.value || []).findIndex((it) => it.type == item.key) != -1;

      return {
        id: item.key,
        label: (
          <div
            className={classNames(
              'flex flex-1 justify-between items-center',
              item.disabled ? 'opacity-50' : ''
            )}
          >
            {item.name}
            {connected ? (
              <span
                className='ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-gray-600 ring-1 ring-inset ring-gray-200'
                aria-hidden='true'
              >
                Connected
              </span>
            ) : null}
          </div>
        ),
        icon: (
          <img
            src={item.icon}
            className={classNames(
              'text-gray-400 group-hover:text-indigo-600',
              'h-5 w-5 shrink-0',
              item.disabled ? 'opacity-50' : ''
            )}
            aria-hidden='true'
          />
        ),
        buttonProps: { isStatic: item.disabled || connected },
        onClick: item.onClick
      };
    });
  }, [adAccounts, props.value]);

  return (
    <>
      <AdModals
        adCredsMap={adCredsMap}
        adModals={adModals}
        setAdModal={setAdModal}
        control={props.control}
        connect={connect}
      />

      <div className={classNames('flex flex-1 flex-col', props.className)} aria-label='Sidebar'>
        <Menu
          selectedKeys={(props.value || []).map((it) => it.type)}
          sectionClassName={'gap-y-1'}
          items={options}
        />
      </div>
    </>
  );
}
