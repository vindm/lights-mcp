import React, { useMemo } from 'react';
import { AdsAccount } from '#/src/types/Workspace';
import { Select, SelectProps } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { platformOptions } from '#/src/constants/PlatformOptions';

export const AdAccountSelect: React.FC<
  { adAccounts?: AdsAccount[] } & Omit<SelectProps, 'options'>
> = (props) => {
  const { adAccounts, ...rest } = props;

  const [workspace] = useWorkspace();

  const accountOptions = useMemo(() => {
    return (
      (adAccounts || workspace?.adsAccount || []).filter(Boolean).map((a) => {
        const platform = platformOptions.find((v) => v.value == a.type);
        return { value: a.id, label: `${a.adsAccountName}`, imgSrc: platform!.imgSrc };
      }) || []
    );
  }, [adAccounts, workspace?.adsAccount]);

  return <Select options={accountOptions} {...rest} />;
};
