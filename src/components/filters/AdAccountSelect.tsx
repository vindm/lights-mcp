import React, { useMemo } from 'react';

import { Select, SelectProps } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import { AdsAccount } from '#/src/types/AdsAccount';

export const AdAccountSelect: React.FC<
  { adAccounts?: AdsAccount[] } & Omit<SelectProps, 'options'>
> = (props) => {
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
      buttonProps={{ 'data-testid': 'select-ad-account-dropdown' }}
      options={accountOptions}
      withSearch={accountOptions?.length > 10}
      searchPlaceholder={'Search by name or id...'}
      emptyList={'No ad accounts found'}
      buttonProps={{ 'data-userflow-id': 'ad-accounts-select' }}
      {...rest}
    />
  );
};
