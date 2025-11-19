import { PlusIcon } from '@heroicons/react/20/solid';
import React, { forwardRef, useCallback, useMemo } from 'react';
import { Key } from 'react-aria-components';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  Icon,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  MenuSectionHeaderProps,
  Switch,
  pluralize,
  useDropdownMenu
} from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import {
  useWorkspaceLatestSelectedAdsAccountId,
  useWorkspaceLatestSelectedAdsAccountIds
} from '../hooks/useWorkspaceLatestSelectedAdsAccountId';

export const AdAccountSelector = forwardRef<
  HTMLButtonElement,
  {
    prefix?: string | null;
    adsAccounts?: AdsAccount[];
    value?: AdsAccount['id'][];
    onChange: (value: string[]) => void;
    onMultipleSwitch?: ({
      isSelected,
      setMultiple,
      onOpenChange
    }: {
      isSelected: boolean;
      setMultiple: (isSelected: boolean) => void;
      onOpenChange: (isOpen: boolean) => void;
    }) => void;
  } & Omit<DropdownProps, 'options' | 'children' | 'onOpenChange' | 'actions'>
>((props, ref) => {
  const [workspace] = useWorkspace();

  const {
    adsAccounts = workspace?.adsAccount,
    onChange,
    onMultipleSwitch: initialOnMultipleSwitch,
    prefix,
    ...rest
  } = props;

  const setLatestSelectedAdsAccountId = useWorkspaceLatestSelectedAdsAccountId();
  const setLatestSelectedAdsAccountIds = useWorkspaceLatestSelectedAdsAccountIds();

  const handleChange = useCallback(
    (adsAccountIds: Key[]) => {
      adsAccountIds = Array.from(adsAccountIds) as string[];
      onChange(adsAccountIds as string[]);
      setLatestSelectedAdsAccountId(adsAccountIds[0] as string);
      setLatestSelectedAdsAccountIds(adsAccountIds as string[]);
    },
    [onChange, setLatestSelectedAdsAccountId, setLatestSelectedAdsAccountIds]
  );

  const onMultipleSwitch =
    initialOnMultipleSwitch ||
    (({ isSelected, setMultiple }) => {
      setMultiple(isSelected);
    });

  const platformOptions = usePlatformOptions();

  const accountOptions = useMemo<IMenuItem<string>[]>(() => {
    return (
      (adsAccounts || [])
        .filter(Boolean)
        .sort((a, b) => (a.adsAccountName > b.adsAccountName ? 1 : -1))
        .map((a) => {
          const platform = platformOptions.find((v) => v?.value == a.type);

          return {
            id: String(a.id),
            label: `${a.adsAccountName}`,
            selectedIcon: platform?.Icon,
            group: platform?.label,
            buttonProps: {
              className: 'cursor-pointer'
            },
            type: a.type
          } as IMenuItem<string>;
        }) || []
    );
  }, [adsAccounts, platformOptions]);

  const {
    open,
    groups,
    value,
    setValue,
    filter,
    hiddenKeys,
    selectedKeys,
    disabledKeys: disabledKeysFromDropdown,
    selectedProperties,
    multiple,
    setMultiple,
    onOpenChange,
    onFilterChange,
    sort
  } = useDropdownMenu({
    options: accountOptions,
    value: rest.value,
    onChange: handleChange as (value: Key | Key[]) => void
  });

  const disabledKeys = useMemo(() => {
    return [...disabledKeysFromDropdown].filter(Boolean);
  }, [disabledKeysFromDropdown]);

  const onAction = useCallback(
    (accountId: Key | Key[]) => {
      Array.isArray(accountId) && (accountId = accountId[0]);
      let selection;

      if (multiple) {
        if (selectedKeys.includes(accountId)) {
          selection = selectedKeys.length > 1 && selectedKeys?.filter((key) => key !== accountId);
        } else {
          selection = [...selectedKeys, accountId];
        }

        if (selection) {
          setValue?.(selection);
        }
      } else {
        setValue?.([accountId]);
        onOpenChange(false);
      }
    },
    [multiple, selectedKeys, setValue, onOpenChange]
  );

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps: MenuSectionHeaderProps) => {
      const platform = platformOptions.find(
        (v) => v?.label == menuSectionHeaderComponentProps.group
      );
      const adsAccountsForPlatformLength =
        adsAccounts?.filter((acc) => acc.type === platform?.value)?.length || 0;

      return (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          className={adsAccountsForPlatformLength > 5 ? 'sticky top-0' : ''}
          group={
            platform ? (
              <div className={'inline-flex items-center gap-x-2'}>
                <Icon
                  icon={platform.Icon || platform?.imgSrc}
                  iconProps={{ className: 'w-4 h-4 shrink-0' }}
                />
                <span>{platform?.label}</span>
              </div>
            ) : (
              menuSectionHeaderComponentProps.group
            )
          }
        />
      );
    },
    [platformOptions, adsAccounts]
  );

  const label = (
    <DropdownMenuLabel
      selectedProperties={selectedProperties as IMenuItem<string>[]}
      placeholder={'Select ad account'}
      multiple
      open={open}
      prefix={
        typeof prefix === 'undefined'
          ? `${pluralize(selectedProperties.length, 'Account')}:`
          : prefix
      }
    />
  );

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight='outline'
      width={'350px'}
      ref={ref}
      withChevron
      buttonProps={buttonProps}
      label={label}
      {...rest}
      open={open}
      controlled={true}
      onOpenChange={onOpenChange}
      actions={[]}
    >
      <div className={'overflow-y-auto'}>
        {accountOptions?.length > 5 ? (
          <DropdownMenuSearchField
            autoFocus={open}
            value={filter}
            placeholder={'Search ad account...'}
            aria-label={'Search ad account'}
            onChange={onFilterChange}
          />
        ) : null}

        <DropdownMenu
          groups={groups}
          autoFocus={false}
          selectedKeys={value}
          disabledKeys={disabledKeys}
          hiddenKeys={hiddenKeys}
          collapseMode={'multiple'}
          selectionMode={multiple && Boolean(onMultipleSwitch) ? 'multiple' : 'single'}
          emptyList={
            filter ? (
              <MenuSearchEmptyResult />
            ) : (
              <div className='py-2 px-3 flex flex-col gap-2'>
                <span className='text-xs text-gray-500'>No ad accounts found</span>
                <NavButton
                  size={'xs'}
                  color={'secondary'}
                  weight={'solid'}
                  className={'w-fit'}
                  to={'/settings/ads'}
                  icon={PlusIcon}
                >
                  Add account
                </NavButton>
              </div>
            )
          }
          onAction={onAction}
          className={'py-1'}
          dependencies={[adsAccounts, onAction, MenuSectionHeaderComponent]}
          MenuSectionHeaderComponent={MenuSectionHeaderComponent}
          sortFn={sort}
        />
      </div>
      {Boolean(onMultipleSwitch) && adsAccounts?.length && adsAccounts?.length > 1 ? (
        <div
          data-userflow-id={'multiple-selection-switch'}
          className={'px-4 py-3 border-t sticky bottom-0 z-50'}
        >
          <Switch
            className={'cursor-pointer w-fit'}
            isSelected={multiple}
            onChange={(isSelected) => {
              onMultipleSwitch?.({ isSelected, setMultiple, onOpenChange });
            }}
          >
            <span className={'text-xs font-medium'}>Multiple selection</span>
            {value && value?.length > 1 && !multiple ? (
              <span className={'text-[11px] font-normal text-gray-400 -ml-1 mt-0.5'}>
                Select one ad account
              </span>
            ) : null}
          </Switch>
        </div>
      ) : null}
    </Dropdown>
  );
});

const buttonProps = {
  flex: true,
  'data-testid': 'select-ad-account-dropdown',
  'data-userflow-id': 'ad-accounts-select'
};
