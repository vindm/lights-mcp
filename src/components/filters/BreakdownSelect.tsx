import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { MenuSectionHeader } from '#/packages/ui/src/components/Menu/MenuSection';
import { NavButton } from '#/src/components/NavButton';
import { useDimensionsOptions } from '#/src/hooks/ModelField/useDimensionsOptions';
import { usePlatforms } from '#/src/hooks/usePlatforms';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelFieldGroupName } from '#/src/types/ModelField';

export const BreakdownSelect = (
  props: Omit<SelectProps, 'options'> & {
    adsAccount: AdsAccount;
    withAdId: boolean;
    exclude: string[];
  }
) => {
  const { adsAccount, withAdId, exclude, ...rest } = props;

  const pathName = usePathname();
  const platforms = usePlatforms();
  const adsAccountPlatform = adsAccount?.type;
  const dimensionOptions = useDimensionsOptions({
    adsAccountId: adsAccount?.id,
    adsAccountType: adsAccount?.type,
    withAdId,
    exclude
  });

  return (
    <Select
      buttonProps={{ 'data-testid': 'select-breakdown-dropdown', ...props.buttonProps }}
      data-userflow-id={'group-by-popover'}
      withSearch
      searchPlaceholder={'Search dimension'}
      options={dimensionOptions}
      MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
        const platform = platforms.get(adsAccountPlatform);

        return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ||
          menuSectionHeaderComponentProps.group === 'Default dimensions' ? (
          <MenuSectionHeader
            {...menuSectionHeaderComponentProps}
            group={
              <div className={'flex items-center gap-x-2 sticky top-0'}>
                <img src={platform?.logo} className={'w-3.5 h-3.5'} />
                <span>{platform?.name} dimensions</span>
              </div>
            }
          />
        ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.CUSTOM_DIMENSION ||
          menuSectionHeaderComponentProps.group === 'Custom' ? (
          <MenuSectionHeader
            {...menuSectionHeaderComponentProps}
            group={
              <div className={'flex flex-1 items-center gap-x-2 w-full'}>
                <div className={'flex-1'}>
                  <span>{menuSectionHeaderComponentProps.group}</span>
                </div>
                <NavButton
                  size={'xs'}
                  color={'neutral'}
                  weight={'inline'}
                  className={'p-0'}
                  noBorder
                  tip={{
                    content: 'Manage custom dimensions',
                    positionStrategy: 'fixed',
                    place: 'right'
                  }}
                  justify={'between'}
                  target={'_blank'}
                  to={`/settings/custom-dimensions?from=${pathName}`}
                  icon={Cog6ToothIcon}
                />
              </div>
            }
          />
        ) : menuSectionHeaderComponentProps.group ===
          `${ModelFieldGroupName.AI_DIMENSION} dimensions` ? (
          <MenuSectionHeader
            {...menuSectionHeaderComponentProps}
            group={'AI-generated dimensions'}
          />
        ) : (
          <MenuSectionHeader {...menuSectionHeaderComponentProps} />
        );
      }}
      {...rest}
    />
  );
};
