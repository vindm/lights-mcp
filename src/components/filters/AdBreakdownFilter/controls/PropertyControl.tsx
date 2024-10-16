import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React, { useCallback, useMemo, useState } from 'react';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuSearchField,
  DropdownProps,
  MenuKey,
  SelectOption,
  SelectProps,
  useSelectItems
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { MenuSectionHeader } from '#/packages/ui/src/components/Menu/MenuSection';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { NavButton } from '#/src/components/NavButton';

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountIds?: AdsAccount['id'][];
    }
> = (props) => {
  const { label, value, adsAccountIds, onChange, onOpenChange, ...rest } = props;

  const pathName = usePathname();
  const platforms = usePlatforms();
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const metricItems = useMemo<SelectOption[]>(
    () =>
      (getMeasurementOptions(modelFields) || []).map(({ description, ...opt }) => ({
        ...opt,
        collapsible: true,
        tooltip: description
      })),
    [modelFields]
  );
  const adsAccounts = useWorkspaceAdsAccount(adsAccountIds);
  const adsAccountType = adsAccounts?.[0]?.type;
  const fieldItems = useDimensionsOptions({
    adsAccounts
  });

  const allItems = useMemo(() => [...fieldItems, ...metricItems], [fieldItems, metricItems]);

  const options = useSelectItems({ options: allItems });

  const [open, setOpen] = useState(false);

  const selectedKeys: MenuKey[] = useMemo(
    () => (Array.isArray(value) ? value : [value]).filter(Boolean),
    [value]
  );

  const selected = useMemo(
    () => options?.filter((it) => selectedKeys.includes(it.id)),
    [options, selectedKeys]
  );

  const { filter, filteredKeys: hiddenFieldKeys, onFilterChange } = useMenuSearch(options);

  const handleFilterChange = useCallback((e) => onFilterChange(e.target.value), [onFilterChange]);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen);
      onOpenChange?.(isOpen);
      onFilterChange('');
    },
    [onOpenChange, onFilterChange]
  );

  const handleChange = useCallback(
    (id: MenuKey) => {
      onChange(id);
      handleOpenChange(false);
    },
    [onChange, handleOpenChange]
  );

  const dropLabel = useMemo(
    () => <DropdownMenuLabel prefix={label} selectedProperties={selected} />,
    [label, selected]
  );

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      width={'350px'}
      wFull
      label={dropLabel}
      open={open}
      onOpenChange={handleOpenChange}
      {...rest}
    >
      <DropdownMenuSearchField value={filter} onChange={handleFilterChange} autoFocus />
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenFieldKeys}
        items={options}
        withCheckMark={false}
        onAction={handleChange}
        emptyList={'No matched items'}
        MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
          const platform = platforms.get(adsAccountType);

          return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ||
            menuSectionHeaderComponentProps.group === platform?.name ? (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={
                <div className={'flex items-center gap-x-2 sticky top-0'}>
                  <img src={platform?.logo} className={'w-3.5 h-3.5'} />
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
              group={
                menuSectionHeaderComponentProps.group === ModelFieldGroupName.AI_DIMENSION
                  ? `${menuSectionHeaderComponentProps.group} dimensions`
                  : menuSectionHeaderComponentProps.group
              }
            />
          );
        }}
      />
    </Dropdown>
  );
};
