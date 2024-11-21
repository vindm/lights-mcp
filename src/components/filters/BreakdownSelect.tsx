import { PlusIcon } from '@heroicons/react/20/solid';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React, { useCallback, useMemo } from 'react';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import {
  AvatarStack,
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  Icon,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  classNames,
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
  const platform = adsAccountPlatform && platforms.get(adsAccountPlatform);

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
    onFilterChange,
    sort
  } = useDropdownMenu({
    options: dimensionOptions,
    value: rest.value
  });

  const usedPlatforms = useMemo(
    () => Array.from(new Set(adsAccounts?.map((acc) => acc.type) || [])).filter(Boolean),
    [adsAccounts]
  );

  const isMultiple = usedPlatforms.length > 1;

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps) => {
      return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ? (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          group={
            isMultiple ? (
              <div className={'flex items-center gap-x-2 sticky top-0'}>
                <AvatarStack
                  size={'sm'}
                  total={usedPlatforms?.length}
                  limit={5}
                  direction={'ltr'}
                  defaultColor={'bg-white'}
                  avatarClassName={classNames(
                    'outline-0 rounded-xs transition-all',
                    usedPlatforms.length > 1 ? 'shadow-[0_0_1px_1px_white]' : 'shadow-none'
                  )}
                >
                  {usedPlatforms
                    .slice(0, 5)
                    .reverse()
                    .map((id) => (
                      <Icon
                        key={id}
                        icon={platforms.get(id)?.element}
                        iconProps={{ className: 'w-3.5 h-3.5' }}
                      />
                    ))}
                </AvatarStack>
                <span>Channel dimensions</span>
              </div>
            ) : (
              <div className={'flex items-center gap-x-2 sticky top-0'}>
                <Icon icon={platform?.element} iconProps={{ className: 'w-3.5 h-3.5' }} />
                <span>{platform?.name} dimensions</span>
              </div>
            )
          }
        />
      ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.CUSTOM_DIMENSION ? (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          group={
            <div className={'flex-1'}>
              <span>{menuSectionHeaderComponentProps.group} dimensions</span>
            </div>
          }
        />
      ) : (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          group={`${menuSectionHeaderComponentProps.group} dimensions`}
        />
      );
    },
    [pathName, platform, usedPlatforms]
  );

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight='outline'
      width={'350px'}
      withChevron
      data-test-id={'select-breakdown-dropdown'}
      buttonProps={{
        'data-userflow-id': 'group-by-popover',
        flex: true
      }}
      open={open}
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
        suffix={
          <NavButton
            size={'xs'}
            color={'primary'}
            weight={'ghost'}
            tip={{
              content: 'Create custom dimensions',
              positionStrategy: 'fixed',
              place: 'bottom'
            }}
            justify={'between'}
            to={`/settings/custom-dimensions?from=${pathName}`}
            onClick={() => {
              onOpenChange(false);
            }}
            icon={PlusIcon}
            disableExtraIconPadding
            className={
              'bg-primary-50 hover:bg-primary-800 border-primary-50 hover:border-primary-800 text-dark-950 hover:text-white'
            }
          />
        }
      />
      <DropdownMenu
        groups={groups}
        autoFocus={false}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        onAction={onChange}
        selectionMode={'single'}
        emptyList={filter ? <MenuSearchEmptyResult /> : 'No dimensions found'}
        MenuSectionHeaderComponent={MenuSectionHeaderComponent}
        sortFn={sort}
        data-userflow-id={'group-by-dropdown'}
      />
    </Dropdown>
  );
};
