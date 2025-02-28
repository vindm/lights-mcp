import React, { useMemo } from 'react';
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
  SelectOption,
  SelectProps,
  useDropdownMenu,
  useSelectItems
} from '#/packages/ui';
import { MenuSectionHeader } from '#/packages/ui/src/components/Menu/MenuSection';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountIds?: AdsAccount['id'][];
    }
> = (props) => {
  const { label, adsAccountIds, onChange, ...rest } = props;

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

  const {
    open,
    groups,
    filter,
    setValue,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    selectedProperties,
    onOpenChange,
    onFilterChange,
    sort
  } = useDropdownMenu({
    options,
    value: rest.value,
    onChange,
    onOpenChange: rest.onOpenChange,
    withMultiple: false
  });

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      width={'350px'}
      wFull
      label={<DropdownMenuLabel prefix={label} selectedProperties={selectedProperties} />}
      open={open}
      onOpenChange={onOpenChange}
      {...rest}
    >
      <DropdownMenuSearchField
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        autoFocus={false}
      />
      <DropdownMenu
        groups={groups}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        emptyList={'No matched items'}
        sortFn={sort}
        truncate={10}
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
              group={`${menuSectionHeaderComponentProps.group} dimensions`}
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
        dependencies={[groups]}
        onAction={setValue}
      />
    </Dropdown>
  );
};
