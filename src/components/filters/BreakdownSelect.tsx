import { CubeIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { useDimensionsOptions } from '#/src/hooks/useDimensionsOptions';

export const BreakdownSelect = (
  props: Omit<SelectProps, 'options'> & { adsAccountId?: string }
) => {
  const dimensionOptions = useDimensionsOptions({ adsAccountId: props.adsAccountId });

  return (
    <Select
      buttonProps={{ 'data-testid': 'select-breakdown-dropdown', ...props.buttonProps }}
      withSearch
      options={dimensionOptions}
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
