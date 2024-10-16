import React, { useMemo, useState } from 'react';

import { Key } from 'react-aria-components';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useFlagWithAnalytics } from '#/packages/analytics';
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
  MenuSelectionMode,
  Switch,
  useDropdownMenu,
  useImmediateItemState
} from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const AdAccountSelect = React.forwardRef<
  HTMLButtonElement,
  {
    adsAccounts?: AdsAccount[];
    value?: AdsAccount['id'][];
    onChange: (value: Key[]) => void;
  } & Omit<DropdownProps, 'options'>
>((props, ref) => {
  const { adsAccounts, onChange, ...rest } = props;

  const withGroupMultipleSelection = useFlagWithAnalytics('superads.adaccounts.multiple-group');
  const withMultipleSelection = useFlagWithAnalytics('superads.adaccounts.multiple');

  const [workspace] = useWorkspace();
  const platformOptions = usePlatformOptions();

  const accountOptions = useMemo<IMenuItem[]>(() => {
    return (
      (adsAccounts || workspace?.adsAccount || [])
        .filter(Boolean)
        .sort((a, b) => (a.adsAccountName > b.adsAccountName ? 1 : -1))
        .map((a) => {
          const platform = platformOptions.find((v) => v.value == a.type);

          return {
            id: a.id,
            label: `${a.adsAccountName}`,
            selectedIcon: platform?.Icon,
            group: platform?.label
          } as IMenuItem;
        }) || []
    );
  }, [adsAccounts, platformOptions, workspace?.adsAccount]);

  const {
    open,
    filter,
    groups,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    selectedProperties,
    onOpenChange,
    onFilterChange
  } = useDropdownMenu({
    options: accountOptions,
    value: rest.value
  });

  const [value, setValue] = useImmediateItemState<Key[]>(selectedKeys, onChange);

  const [multiple, setMultiple] = useState<boolean>(selectedProperties?.length > 1);

  const [multipleGroup, setMultipleGroup] = useState<Platform | null>(() =>
    selectedProperties?.length > 1
      ? (platformOptions.find((opt) => opt?.label === selectedProperties[0].group)
          ?.value as Platform)
      : null
  );

  const groupsWithMultiple = useMemo(
    () =>
      groups.map((group) => ({
        ...group,
        multiple: multipleGroup === platformOptions.find((opt) => opt.label === group.header)?.value
      })),
    [multipleGroup, groups, platformOptions]
  );

  const onAction = (accountId: Key | Key[]) => {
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
        setValue?.(
          multipleGroup
            ? selection.filter(
                (accountId) =>
                  adsAccounts?.find((acc) => acc.id === accountId)?.type === multipleGroup
              )
            : selection
        );
      }
    } else {
      setMultipleGroup(null);
      setValue?.([accountId]);
      onOpenChange(false);
    }
  };

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'tertiary'}
      width={'350px'}
      ref={ref}
      withChevron
      buttonProps={{
        flex: true,
        'data-testid': 'select-ad-account-dropdown',
        'data-userflow-id': 'ad-accounts-select'
      }}
      label={
        <DropdownMenuLabel
          selectedProperties={selectedProperties}
          placeholder={'Select ad account'}
          multiple
          // prefix={'Account:'}
          open={open}
        />
      }
      {...rest}
      open={open}
      controlled={true}
      onOpenChange={onOpenChange}
    >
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
        emptyList={filter ? <MenuSearchEmptyResult /> : 'No ad accounts found'}
        onAction={onAction}
        className={'py-1'}
        MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
          const platform = platformOptions.find(
            (v) => v?.label == menuSectionHeaderComponentProps.group
          );
          const isMultiple = multipleGroup === platform?.value;

          return (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              className={
                adsAccounts?.filter((acc) => acc.type === platform.value)?.length > 5
                  ? 'sticky top-8'
                  : ''
              }
              actions={
                withGroupMultipleSelection &&
                adsAccounts?.filter((acc) => acc.type === platform.value)?.length > 1 ? (
                  <Switch
                    tip={{
                      content: isMultiple ? 'Select single' : 'Select multiple',
                      place: 'bottom-start',
                      positionStrategy: 'fixed'
                    }}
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
        }}
      />
      {withMultipleSelection && adsAccounts?.length > 1 ? (
        <div className={'px-4 py-3 border-t'}>
          <Switch
            className={'cursor-pointer'}
            isSelected={multiple}
            onChange={(isSelected) => setMultiple(isSelected)}
          >
            <span className={'text-xs font-medium'}>Multiple selection</span>
          </Switch>
        </div>
      ) : null}
    </Dropdown>
  );
});
