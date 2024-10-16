import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  Icon,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  Switch,
  useDropdownMenu
} from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';

export const BreakdownSelect = (
  props: Omit<DropdownProps, 'options'> & {
    value?: string;
    onChange: DropdownMenuProps['onAction'];
    adsAccounts?: AdsAccount[];
    withAdId: boolean;
    exclude: string[];
  }
) => {
  const { adsAccounts, withAdId, exclude, onChange, ...rest } = props;

  const pathName = usePathname();
  const platforms = usePlatforms();
  const adsAccountPlatform = adsAccounts?.[0]?.type;

  const dimensionOptions = useDimensionsOptions({
    adsAccounts,
    withAdId,
    exclude
  });

  const {
    open,
    groups,
    filter,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    selectedProperties,
    onOpenChange,
    onFilterChange
  } = useDropdownMenu({
    options: dimensionOptions,
    value: rest.value
  });

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'tertiary'}
      width={'350px'}
      withChevron
      data-test-id={'select-breakdown-dropdown'}
      buttonProps={{
        'data-userflow-id': 'group-by-popover',
        flex: true
      }}
      onOpenChange={onOpenChange}
      label={
        <DropdownMenuLabel
          selectedProperties={selectedProperties}
          placeholder={'Select dimension'}
          prefix={'Group by'}
          open={open}
        />
      }
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        placeholder={'Search dimension...'}
        aria-label={'Search dimension'}
        onChange={(e) => onFilterChange(e.target.value)}
      />
      <DropdownMenu
        groups={groups}
        autoFocus={false}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        selectionMode={'single'}
        onAction={onChange}
        emptyList={filter ? <MenuSearchEmptyResult /> : 'No dimensions found'}
        MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
          const platform = platforms.get(adsAccountPlatform);

          return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ? (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={
                <div className={'flex items-center gap-x-2 sticky top-0'}>
                  <Icon
                    icon={platform?.element || platform?.imgSrc}
                    iconProps={{ className: 'w-3.5 h-3.5' }}
                  />
                  <span>{platform?.name} dimensions</span>
                </div>
              }
            />
          ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.CUSTOM_DIMENSION ? (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={
                <div className={'flex flex-1 items-center gap-x-2 w-full'}>
                  <div className={'flex-1'}>
                    <span>{menuSectionHeaderComponentProps.group} dimensions</span>
                  </div>
                  <NavButton
                    size={'xs'}
                    color={'neutral'}
                    weight={'inline'}
                    className={'p-0 text-gray-500 hover:text-gray-800'}
                    noBorder
                    tip={{
                      content: 'Manage custom dimensions',
                      positionStrategy: 'fixed',
                      place: 'bottom'
                    }}
                    justify={'between'}
                    target={'_blank'}
                    to={`/settings/custom-dimensions?from=${pathName}`}
                    icon={Cog6ToothIcon}
                  />
                </div>
              }
            />
          ) : (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={`${menuSectionHeaderComponentProps.group} dimensions`}
            />
          );
        }}
      />
    </Dropdown>
  );
};
