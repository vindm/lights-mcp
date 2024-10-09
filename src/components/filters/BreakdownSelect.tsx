import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { Select, SelectProps } from '#/packages/ui';
import { MenuSectionHeader } from '#/packages/ui/src/components/Menu/MenuSection';
import { NavButton } from '#/src/components/NavButton';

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
      width={'350px'}
      searchPlaceholder={'Search dimension'}
      options={dimensionOptions}
      MenuSectionHeaderComponent={(menuSectionHeaderComponentProps) => {
        const platform = platforms.get(adsAccountPlatform);

        return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ? (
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
            group={`${menuSectionHeaderComponentProps.group} dimensions`}
          />
        );
      }}
      {...rest}
    />
  );
};
