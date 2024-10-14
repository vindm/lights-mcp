import React, { forwardRef, useMemo } from 'react';

import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Select, SelectProps } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const AdAccountSelect: React.FC<
  { adAccounts?: AdsAccount[] } & Omit<SelectProps, 'options'>
> = forwardRef<HTMLSelectElement, { adAccounts?: AdsAccount[] } & Omit<SelectProps, 'options'>>(
  (props, ref) => {
    const { adAccounts, ...rest } = props;

    const [workspace] = useWorkspace();
    const platformOptions = usePlatformOptions();

    const accountOptions = useMemo(() => {
      return (
        (adAccounts || workspace?.adsAccount || [])
          .filter(Boolean)
          .sort((a, b) => {
            return a.adsAccountName > b.adsAccountName ? 1 : -1;
          })
          .map((a) => {
            const platform = platformOptions.find((v) => v.value == a.type);
            return {
              value: a.id,
              label: `${a.adsAccountName}`,
              imgSrc: platform?.imgSrc,
              group: platform?.label
            };
          }) || []
      );
    }, [adAccounts, platformOptions, workspace?.adsAccount]);

    return (
      <Select
        buttonProps={{
          'data-testid': 'select-ad-account-dropdown',
          'data-userflow-id': 'ad-accounts-select'
        }}
        options={accountOptions}
        withSearch={accountOptions?.length > 10}
        searchPlaceholder={'Search by name or id...'}
        emptyList={'No ad accounts found'}
        ref={ref}
        {...rest}
      />
    );
  }
);

AdAccountSelect.displayName = 'AdAccountSelect';
