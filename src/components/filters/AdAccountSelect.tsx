import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useMemo, useState } from 'react';
import { Key } from 'react-aria-components';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics, useFlagWithAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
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
  Switch,
  useDropdownMenu
} from '#/packages/ui';
import { MenuSectionHeaderProps } from '#/packages/ui/src/components/Menu/MenuSection';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { NavButton } from '../NavButton';

export const AdAccountSelect = React.forwardRef<
  HTMLButtonElement,
  {
    adsAccounts?: AdsAccount[];
    value?: AdsAccount['id'][];
    onChange: (value: Key[]) => void;
  } & Omit<DropdownProps, 'options' | 'children'>
>((props, ref) => {
  const analytics = useAnalytics();
  const [workspace] = useWorkspace();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const { adsAccounts = workspace?.adsAccount, onChange, ...rest } = props;

  const withMultipleSelectionSubscriptionFlag = subscription?.flags.multiAccount;
  const withMultipleSelectionUnleashFlag = useFlagWithAnalytics('superads.adaccounts.multiple');

  const withMultipleSelection =
    withMultipleSelectionSubscriptionFlag && withMultipleSelectionUnleashFlag;

  const withGroupMultipleSelection =
    useFlagWithAnalytics('superads.adaccounts.multiple-group') && !withMultipleSelection;

  const platformOptions = usePlatformOptions();

  const accountOptions = useMemo<IMenuItem[]>(() => {
    return (
      (adsAccounts || [])
        .filter(Boolean)
        .sort((a, b) => (a.adsAccountName > b.adsAccountName ? 1 : -1))
        .map((a) => {
          const platform = platformOptions.find((v) => v?.value == a.type);

          return {
            id: a.id,
            label: `${a.adsAccountName}`,
            selectedIcon: platform?.Icon,
            group: platform?.label,
            buttonProps: {
              className: 'cursor-pointer'
            },
            type: a.type
          } as IMenuItem;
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
    onChange
  });

  const disabledKeys = useMemo(() => {
    return [
      ...disabledKeysFromDropdown,
      ...accountOptions
        .filter((a) => {
          const platform = platformOptions.find((v) => v?.value == a.type);

          return multiple && platform && platform.value === Platform.GOOGLE_ADS;
        })
        .map((a) => a.id)
    ].filter(Boolean);
  }, [disabledKeysFromDropdown, accountOptions, platformOptions, multiple]);

  const switchMultipleSelection = useMemo(
    () =>
      setMultiple &&
      ((isSelected: boolean) => {
        if (!withMultipleSelection) {
          paywallTrigger(PAYWALL_TYPE.MULTI_ACCOUNT);
          analytics.track('upgrade.paywall', {
            currentSubscription: subscription?.type,
            paywallType: PAYWALL_TYPE.MULTI_ACCOUNT
          });
          onOpenChange(false);
          return;
        }

        setMultiple(isSelected);
      }),
    [setMultiple, withMultipleSelection, subscription?.type, onOpenChange]
  );
  const [multipleGroup, setMultipleGroup] = useState<Platform | null>(() =>
    selectedProperties?.length > 1 && withGroupMultipleSelection
      ? (platformOptions.find((opt) => opt?.label === selectedProperties[0].group)
          ?.value as Platform)
      : null
  );

  const groupsWithMultiple = useMemo(
    () =>
      groups.map((group) => ({
        ...group,
        multiple:
          multipleGroup === platformOptions.find((opt) => opt?.label === group.header)?.value
      })),
    [multipleGroup, groups, platformOptions]
  );

  const onAction = useCallback(
    (accountId: Key | Key[]) => {
      Array.isArray(accountId) && (accountId = accountId[0]);
      const account = adsAccounts?.find((acc) => acc.id === accountId);

      let selection;

      if (multiple || multipleGroup === account?.type) {
        if (selectedKeys.includes(accountId)) {
          selection = selectedKeys.length > 1 && selectedKeys?.filter((key) => key !== accountId);
        } else {
          selection = [...selectedKeys, accountId];
        }

        if (selection) {
          const value =
            !multiple && multipleGroup
              ? selection.filter(
                  (accountId) =>
                    adsAccounts?.find((acc) => acc.id === accountId)?.type === multipleGroup
                )
              : selection.filter(
                  (accountId) =>
                    adsAccounts?.find((acc) => acc.id === accountId)?.type !== Platform.GOOGLE_ADS
                );

          setValue?.(value);
        }
      } else {
        setMultipleGroup(null);
        setValue?.([accountId]);
        onOpenChange(false);
      }
    },
    [onOpenChange, adsAccounts, multipleGroup, selectedKeys, multiple]
  );

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps: MenuSectionHeaderProps) => {
      const platform = platformOptions.find(
        (v) => v?.label == menuSectionHeaderComponentProps.group
      );
      const isMultiple = multipleGroup === platform?.value;
      const adsAccountsForPlatformLength =
        adsAccounts?.filter((acc) => acc.type === platform?.value)?.length || 0;

      return (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          className={adsAccountsForPlatformLength > 5 ? 'sticky top-0' : ''}
          actions={
            withGroupMultipleSelection && adsAccountsForPlatformLength > 1 ? (
              <Switch
                tip={{
                  content: isMultiple ? 'Select single' : 'Select multiple',
                  place: 'bottom-start',
                  positionStrategy: 'fixed'
                }}
                aria-label={isMultiple ? 'Select single' : 'Select multiple'}
                className={'mr-0'}
                isSelected={isMultiple}
                onChange={(isSelected) =>
                  setMultipleGroup(isSelected && platform?.value ? platform?.value : null)
                }
              />
            ) : null
          }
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
    [platformOptions, multipleGroup, adsAccounts, withGroupMultipleSelection]
  );

  const label = (
    <DropdownMenuLabel
      selectedProperties={selectedProperties}
      placeholder={'Select ad account'}
      multiple
      open={open}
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
    >
      <div className={'overflow-y-auto'}>
        {accountOptions?.length > 5 ? (
          <DropdownMenuSearchField
            autoFocus={open}
            value={filter}
            placeholder={'Search ad account...'}
            aria-label={'Search ad account'}
            onChange={(e) => onFilterChange(e.target.value)}
          />
        ) : null}
        <DropdownMenu
          groups={groupsWithMultiple}
          autoFocus={false}
          selectedKeys={value}
          disabledKeys={disabledKeys}
          hiddenKeys={hiddenKeys}
          collapseMode={'multiple'}
          selectionMode={
            multiple && withMultipleSelection
              ? 'multiple'
              : withGroupMultipleSelection
                ? 'group-multiple'
                : 'single'
          }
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
      {switchMultipleSelection && adsAccounts?.length && adsAccounts?.length > 1 ? (
        <div className={'px-4 py-3 border-t sticky bottom-0 z-50'}>
          <Switch
            className={'cursor-pointer w-fit'}
            isSelected={multiple}
            onChange={switchMultipleSelection}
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
