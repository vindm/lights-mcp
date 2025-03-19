import { PlusIcon } from '@heroicons/react/20/solid';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useMemo, useState } from 'react';
import { Key } from 'react-aria-components';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useFlagWithAnalytics } from '#/packages/analytics';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import {
  AvatarStack,
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  Icon,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  MenuSelectionMode,
  Modal,
  Switch,
  classNames,
  useDropdownMenu
} from '#/packages/ui';
import { CustomDimension } from '#/src/types/CustomDimension';
import { CreateDimensionForm } from '../CustomDimension/CreateDimensionForm';
import { EditDimensionForm } from '../CustomDimension/EditDimensionForm';
import { useCustomBreakdownQuery } from '../CustomDimension/useCustomDimensionsQuery';

const DEFAULT_EXCLUDE = ['currency'];

export const BreakdownSelect = (
  props: Omit<DropdownProps, 'options'> & {
    value?: string | null;
    onChange: DropdownMenuProps['onAction'];
    adsAccounts?: AdsAccount[];
    selectionMode?: MenuSelectionMode;
    maxSelectedPropertiesToShow?: number;
    withAdId: boolean;
    exclude: string[];
  }
) => {
  const {
    adsAccounts,
    withAdId,
    exclude = DEFAULT_EXCLUDE,
    onChange,
    maxSelectedPropertiesToShow = 3,
    ...rest
  } = props;

  const pathName = usePathname();
  const navigate = useRouter();
  const platforms = usePlatforms();

  const adsAccountPlatform = adsAccounts?.[0]?.type;
  const platform = adsAccountPlatform && platforms.get(adsAccountPlatform);

  const { data } = useCustomBreakdownQuery();
  const [editModal, setEditModal] = useState<CustomDimension | null>(null);

  const openEditModal = (fieldPropertyName: string) => {
    const editModalData = data.find((it) => it.propertyName === fieldPropertyName);

    if (!editModalData) {
      return;
    }

    setEditModal(editModalData);
  };

  const dimensionOptions = useDimensionsOptions({
    adsAccounts,
    withAdId,
    exclude,
    onChange,
    openEditModal
  });

  const [addModal, setAddModal] = useState(false);

  const isMultipleBreakdownsEnabled = useFlagWithAnalytics('superads.report.breakdown.multiple');

  const {
    open,
    groups,
    filter,
    value,
    setValue,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    selectedProperties,
    multiple,
    setMultiple,
    onOpenChange,
    onFilterChange,
    sort
  } = useDropdownMenu({
    options: dimensionOptions,
    value: rest.value,
    onChange,
    withMultiple: isMultipleBreakdownsEnabled
  });

  const usedPlatforms = useMemo(
    () => Array.from(new Set(adsAccounts?.map((acc) => acc.type) || [])).filter(Boolean),
    [adsAccounts]
  );

  const isMultiplePlatformsUsed = usedPlatforms.length > 1;

  const onAction = useCallback(
    (breakdown: Key | Key[]) => {
      Array.isArray(breakdown) && (breakdown = breakdown[0]);

      if (multiple) {
        let selection;

        if (selectedKeys.includes(breakdown)) {
          selection = selectedKeys.length > 1 && selectedKeys?.filter((key) => key !== breakdown);
        } else {
          selection = [...selectedKeys, breakdown];
        }

        if (selection) {
          setValue?.(selection);
        }
      } else {
        setValue([breakdown]);
      }
    },
    [multiple, onOpenChange, adsAccounts, selectedKeys]
  );

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps) => {
      return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ? (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          group={
            isMultiplePlatformsUsed ? (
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
          group={`${menuSectionHeaderComponentProps.group} dimensions`}
          actionsPre={
            <Button
              size={'xs'}
              color={'white'}
              weight={'ghost'}
              className={'p-1 text-gray-400 hover:text-gray-800 relative z-10'}
              iconProps={{ className: '' }}
              tip={{
                content: 'Edit custom dimensions',
                positionStrategy: 'fixed',
                place: 'bottom'
              }}
              justify={'between'}
              onClick={() => {
                navigate.push('/settings/custom-dimensions?from=popup');
                onOpenChange(false);
              }}
              icon={Cog6ToothIcon}
              disableExtraIconPadding
            />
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
    <>
      {addModal && (
        <Modal
          show
          size={'2xl'}
          onClose={() => setAddModal(false)}
          title={'Create custom dimension'}
        >
          <CreateDimensionForm
            onSuccess={(res) => {
              onChange?.(res?.propertyName);
              setAddModal(false);
            }}
          />
        </Modal>
      )}
      {editModal && (
        <Modal show size={'2xl'} onClose={() => setEditModal(null)} title={'Edit custom dimension'}>
          <EditDimensionForm
            value={editModal}
            dimensions={data}
            // referenceValue={referenceValueRef.current}
            onSuccess={(res) => {
              onChange?.(res?.propertyName);
              setEditModal(null);
            }}
          />
        </Modal>
      )}
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'white'}
        weight='outline'
        width={'350px'}
        withChevron={Boolean(selectedProperties?.length)}
        data-test-id={'select-breakdown-dropdown'}
        buttonProps={{
          'data-userflow-id': 'group-by-popover',
          flex: true
        }}
        tip={
          selectedProperties?.length > maxSelectedPropertiesToShow
            ? `Group by ${selectedProperties
                .slice(0, selectedProperties?.length - 1)
                .map((it) => it.label)
                .join(', ')} and ${selectedProperties[selectedProperties?.length - 1].label}`
            : ''
        }
        open={open}
        onOpenChange={onOpenChange}
        icon={!selectedProperties?.length ? PlusIcon : null}
        label={
          <DropdownMenuLabel
            selectedProperties={selectedProperties}
            placeholder={'Add dimension'}
            prefix={!selectedProperties?.length ? '' : 'Group by'}
            open={open}
            max={maxSelectedPropertiesToShow}
            multiple={multiple}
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
            !isMultiplePlatformsUsed && (
              <Button
                size={'xs'}
                color={'neutral'}
                weight={'solid'}
                className={'p-1'}
                tip={{
                  content: 'Create custom dimension',
                  positionStrategy: 'fixed',
                  place: 'bottom'
                }}
                justify={'between'}
                onClick={() => {
                  setAddModal(true);
                  onOpenChange(false);
                }}
                icon={PlusIcon}
                disableExtraIconPadding
              />
            )
          }
        />
        <DropdownMenu
          groups={groups}
          autoFocus={false}
          selectedKeys={value}
          disabledKeys={disabledKeys}
          hiddenKeys={hiddenKeys}
          selectionMode={multiple ? 'multiple' : 'single'}
          emptyList={filter ? <MenuSearchEmptyResult /> : 'No dimensions found'}
          MenuSectionHeaderComponent={MenuSectionHeaderComponent}
          sortFn={sort}
          onAction={onAction}
          data-userflow-id={'group-by-dropdown'}
          truncate={Infinity}
          dependencies={[groups, value, disabledKeys, hiddenKeys, filter, multiple, sort, onAction]}
        />
        {isMultipleBreakdownsEnabled ? (
          <div className={'px-4 py-3 border-t z-50'}>
            <Switch className={'cursor-pointer w-fit'} isSelected={multiple} onChange={setMultiple}>
              <span className={'text-xs font-medium'}>Multiple selection</span>
              {value && value?.length > 1 && !multiple ? (
                <span className={'text-[11px] font-normal text-gray-400 -ml-1 mt-0.5'}>
                  Select one dimension
                </span>
              ) : null}
            </Switch>
          </div>
        ) : null}
      </Dropdown>
    </>
  );
};
