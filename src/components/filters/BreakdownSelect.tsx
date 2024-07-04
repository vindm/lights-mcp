import { CubeIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { MenuSectionHeader } from '#/packages/ui/src/components/Menu/MenuSection';
import { NavButton } from '#/src/components/NavButton';
import { useDimensionsOptions } from '#/src/hooks/useDimensionsOptions';
import { usePlatforms } from '#/src/hooks/usePlatforms';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { ModelFieldType } from '#/src/types/ModelField';

export const BreakdownSelect = (
  props: Omit<SelectProps, 'options'> & { adsAccountId?: string }
) => {
  const adsAccount = useWorkspaceAdsAccount(props.adsAccountId);
  const platforms = usePlatforms();
  const dimensionOptions = useDimensionsOptions({ adsAccountId: props.adsAccountId });

  return (
    <Select
      withSearch
      searchPlaceholder={'Search Dimensions'}
      options={dimensionOptions}
      MenuSectionHeaderComponent={(props) => {
        const platform = platforms.get(adsAccount?.type);

        return props.group === ModelFieldType.DIMENSION ? (
          <MenuSectionHeader
            group={
              <div className={'flex items-center gap-x-2'}>
                <img src={platform?.logo} className={'w-4 h-4'} />
                <span>{platform?.name}</span>
              </div>
            }
          />
        ) : props.group === ModelFieldType.CUSTOM_DIMENSION ? (
          <MenuSectionHeader
            group={
              <div className={'flex items-center gap-x-2'}>
                <CubeIcon className={'w-4 h-4'} />
                <span>Custom Dimensions</span>
              </div>
            }
          />
        ) : (
          <MenuSectionHeader group={props.group} />
        );
      }}
      optionsFooter={
        <div className={'border-t bg-white sticky bottom-0 z-10'}>
          <NavButton
            size={'xs'}
            color={'tertiary'}
            weight={'outline'}
            className={'px-4 py-2.5 rounded-none'}
            noBorder
            flex
            wFull
            justify={'between'}
            to={`/settings/custom-dimensions?from=${usePathname()}`}
          >
            <span>Manage dimensions</span>
            <CubeIcon className={'w-4 h-4'} />
          </NavButton>
        </div>
      }
      {...props}
    />
  );
};
