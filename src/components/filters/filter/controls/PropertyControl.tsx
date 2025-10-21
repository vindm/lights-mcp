import React, { useMemo } from 'react';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useReportContext } from '#/packages/content-item/components/ReportContextProvider';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelFieldGroupName, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import {
  AvatarStack,
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  Icon,
  MenuSectionHeader,
  SelectOption,
  SelectProps,
  classNames,
  useDropdownMenu,
  useSelectItems
} from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { AICreativeBreakdowsHeader } from '../../breakdown/AICreativeBreakdowsHeader';

export type PropertyControlProps = Pick<SelectProps, 'label' | 'value' | 'onChange'> &
  Omit<DropdownProps, 'children'> & {
    adsAccountIds?: AdsAccount['id'][];
    excludeTypes?: ModelFieldType[];
    excludeGroups?: ModelFieldGroupName[];
    truncate?: DropdownMenuProps['truncate'];
  };
export const PropertyControl: React.FC<PropertyControlProps> = (props) => {
  const {
    label,
    adsAccountIds,
    onChange,
    truncate = 10,
    excludeTypes,
    excludeGroups,
    ...rest
  } = props;

  const { type } = useReportContext();
  const isCategorizationReport = type === ContentItemType.CATEGORIZATION_REPORT;

  const platforms = usePlatforms();
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const metricItems = useMemo<SelectOption[]>(
    () =>
      !excludeTypes?.includes(ModelFieldType.MEASUREMENT)
        ? (getMeasurementOptions(modelFields) || []).map(({ description, ...opt }) => ({
            ...opt,
            collapsible: true,
            tooltip: description
          }))
        : [],
    [modelFields, excludeTypes]
  );

  const adsAccounts = useWorkspaceAdsAccount(adsAccountIds);
  const adsAccountType = adsAccounts?.[0]?.type;
  const fieldItems = useDimensionsOptions({
    adsAccounts,
    excludeTypes,
    excludeGroups
  });

  const allItems = useMemo(
    () =>
      isCategorizationReport ? [...metricItems, ...fieldItems] : [...fieldItems, ...metricItems],
    [fieldItems, isCategorizationReport, metricItems]
  );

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

  const usedPlatforms = useMemo(
    () => Array.from(new Set(adsAccounts?.map((acc) => acc.type) || [])).filter(Boolean),
    [adsAccounts]
  );

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'white'}
      weight={'outline'}
      width={'350px'}
      containerClassName={'w-auto flex flex-1 basis-1/6 truncate'}
      buttonClassName={'w-full'}
      wFull
      label={<DropdownMenuLabel prefix={label} selectedProperties={selectedProperties} />}
      open={open}
      onOpenChange={onOpenChange}
      {...rest}
    >
      <DropdownMenuSearchField value={filter} onChange={onFilterChange} autoFocus={false} />
      <DropdownMenu
        groups={groups}
        collapseMode={'single'}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        emptyList={'No matched items'}
        sortFn={sort}
        truncate={truncate}
        MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
          const platform = platforms.get(adsAccountType);

          return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ||
            menuSectionHeaderComponentProps.group === platform?.name ? (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={
                <div className={'flex items-center gap-x-2 sticky top-0'}>
                  {adsAccounts?.length > 1 ? (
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
                            icon={platforms.get(id)?.element}
                            iconProps={{ className: 'w-3.5 h-3.5' }}
                          />
                        ))}
                    </AvatarStack>
                  ) : (
                    <img src={platform?.logo} className={'w-3.5 h-3.5'} />
                  )}
                  <span>Channel breakdowns</span>
                </div>
              }
            />
          ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.CUSTOM_DIMENSION ? (
            <MenuSectionHeader {...menuSectionHeaderComponentProps} group={'Custom breakdowns'} />
          ) : (
            <MenuSectionHeader
              {...menuSectionHeaderComponentProps}
              group={
                menuSectionHeaderComponentProps.group === ModelFieldGroupName.AI_DIMENSION ? (
                  <AICreativeBreakdowsHeader adsAccounts={adsAccounts} />
                ) : (
                  menuSectionHeaderComponentProps.group
                )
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
