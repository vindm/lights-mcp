import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { Button, ButtonProps, Dropdown, DropdownMenu, Progressbar, Skeleton } from '#/packages/ui';
import { reauthenticateAdAccount, useTriggerAdAccountsJob } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { Platform } from '#/src/constants/Platform';
import { platformOptions } from '#/src/constants/PlatformOptions';
import { fbLogin } from '#/src/utils/loginToFacebook';
import type { AdsAccount } from '#/src/types/Workspace';
import type { Workspace } from '#/src/types/Workspace';

export const AdAccountListItem: React.FC<{
  adAccount?: AdsAccount;
  onSelect?: (id: AdsAccount['id']) => void;
}> = (props) => {
  const { adAccount } = props;

  if (!adAccount || adAccount?.type === Platform.META) {
    return <MetaAdAccountListItem {...props} />;
  }
};

export const MetaAdAccountListItem: React.FC<{
  adAccount?: AdsAccount;
  onSelect?: (id: AdsAccount['id']) => void;
}> = (props) => {
  const { adAccount, importResult, onSelect } = props;
  const triggerJob = useTriggerAdAccountsJob();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const percentage = Math.ceil((importResult?.percentage || 0) * 100);

  const dropdown = [
    {
      id: 'page',
      label: 'See connected Facebook pages',
      onClick: () => {
        adAccount && onSelect?.(adAccount?.id);
      }
    },
    {
      id: 'sync',
      label: 'Sync now',
      disabled: triggerJob.isSuccess || triggerJob.isLoading,
      onClick: () => {
        adAccount && triggerJob.mutateAsync(adAccount);
      }
    }
  ];

  return (
    <div className={'flex flex-col rounded border border-black/10 p-4'}>
      <div className='flex gap-4 items-center'>
        <div className='flex-1 flex gap-4 items-center'>
          <Skeleton active={!adAccount}>
            <img className='w-6 h-6 mx-1' src={platform?.imgSrc} />
          </Skeleton>
          <div className={'flex flex-col flex-1 gap-1 items-start'}>
            <Skeleton active={!adAccount}>
              <span className={'text-sm font-medium'}>
                {adAccount?.adsAccountName || 'Ad account name by company'}
              </span>
            </Skeleton>
            <Skeleton active={!adAccount}>
              <span className={'text-xs text-gray-500 font-medium'}>
                {adAccount?.adsAccountId || '356222349028771'}
              </span>
            </Skeleton>
          </div>
        </div>

        <Skeleton active={!adAccount}>
          {adAccount?.expiredSession ? (
            <div className='relative w-72 flex gap-3 items-center justify-start'>
              <span className='text-xs text-red-500 font-medium'>Session expired!</span>
              <ReauthenticateMetaButton adAccountId={adAccount.id} />
            </div>
          ) : (
            <div className='w-72 flex gap-3 items-center'>
              <Skeleton active={!importResult}>
                <span className='text-xs text-gray-500 font-medium'>
                  Imported {importResult ? percentage : 100}%
                </span>
              </Skeleton>
              <Skeleton className='flex-1' active={!importResult}>
                <Progressbar className='flex-1' percentage={percentage} />
              </Skeleton>
            </div>
          )}
        </Skeleton>

        <Dropdown
          size={'md'}
          type={'menu'}
          color={'neutral'}
          weight={'ghost'}
          buttonProps={{ noBorder: true }}
          icon={EllipsisHorizontalIcon}
        >
          <DropdownMenu items={dropdown} />
        </Dropdown>
      </div>
    </div>
  );
};

const ReauthenticateMetaButton: React.FC<
  {
    adAccountId: AdsAccount['id'];
  } & ButtonProps
> = (props) => {
  const { adAccountId, ...rest } = props;

  const [workspace, setWorkspace] = useWorkspace();

  const reauthenticate = useMutation({
    mutationFn: async (accountId: string) => {
      const response: any = await fbLogin();

      return await reauthenticateAdAccount({
        workspaceId: workspace!.id,
        accountId,
        accessToken: response.authResponse.accessToken
      });
    },
    onSuccess: (workspace: Workspace) => {
      setWorkspace(workspace);
    }
  });

  return (
    <Button
      color={'secondary'}
      clickArea
      tip={{
        content: 'Your ad account have an expired session. Click to reconnect',
        place: 'bottom'
      }}
      {...rest}
      onClick={() => reauthenticate.mutate(adAccountId)}
    >
      Re-authenticate
    </Button>
  );
};
