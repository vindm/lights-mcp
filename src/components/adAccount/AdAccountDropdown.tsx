'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import { useMemo } from 'react';

import { Dropdown, DropdownMenu, IMenuItem, classNames } from '#/packages/ui';
import { AdModals } from '#/src/components/adAccount/AdModals';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

export const AdAccountDropdown = (props: any) => {
  const { onChange, ...rest } = props;

  const platformOptions = usePlatformOptions();

  const { adModals, setAdModal, adCredsMap, connect } = useAdAccountConnect();

  const options: IMenuItem[] = useMemo(() => {
    return platformOptions.map((item) => {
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
        onClick: () => connect(item.value)
      };
    });
  }, [platformOptions, connect]);

  return (
    <>
      <AdModals
        adCredsMap={adCredsMap}
        adModals={adModals}
        setAdModal={setAdModal}
        submit={onChange}
        connect={connect}
      />

      <Dropdown
        label={'Add accounts'}
        icon={PlusIcon}
        useButtonWidth
        type={'menu'}
        {...rest}
        buttonProps={{
          ...rest.buttonProps,
          ['data-test-id']: 'add-account-dropdown'
        }}
      >
        <DropdownMenu items={options} />
      </Dropdown>
    </>
  );
};
