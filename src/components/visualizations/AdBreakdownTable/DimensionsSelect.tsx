import React, { useMemo } from 'react';
import { Selection } from 'react-aria-components';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldGroupName } from '#/packages/model-field';
import { AvatarStack, Icon, MenuSectionHeader, classNames } from '#/packages/ui';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AICreativeBreakdowsHeader } from '../../filters/breakdown/AICreativeBreakdowsHeader';

export const DimensionsSelect: React.FC<{
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  options: MetricsDropdownOption[];
  adsAccounts: AdsAccount[];
}> = (props) => {
  const { adsAccounts, columns, setColumns, options } = props;

  const selectedKeys = columns.filter((it) => it.propertyName).map((it) => it.propertyName);
  const handleMeasurementsChange = (keys: Selection) => {
    setColumns([...Array.from(keys).map((key) => createBaseColumn(key as string))]);
  };

  const platforms = usePlatforms();

  const platform = platforms.get(adsAccounts?.[0]?.type);

  const usedPlatforms = useMemo(
    () => Array.from(new Set(adsAccounts?.map((acc) => acc.type) || [])).filter(Boolean),
    [adsAccounts]
  );

  const isMultiple = usedPlatforms.length > 1;

  return (
    <MetricsDropdown
      display={'add'}
      selectionMode={'multiple'}
      options={options}
      selectedKeys={selectedKeys}
      onSelectionChange={handleMeasurementsChange}
      label={'Create custom breakdown'}
      placeholder={'Search dimension...'}
      menuProps={{
        MenuSectionHeaderComponent: (menuSectionHeaderComponentProps) => {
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
            />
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
        }
      }}
    />
  );
};
