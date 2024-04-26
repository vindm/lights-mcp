import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AdsAccount, Workspace } from '#/src/types/Workspace';
import { fbLogin } from '#/src/utils/loginToFacebook';

export const DataSourceExpired: React.FC<{
  adAccount?: AdsAccount;
}> = (props) => {
  const { adAccount } = props;

  return (
    <div className='w-full flex gap-4 items-center justify-between sm:justify-start relative'>
      <div className={'flex gap-3 items-center justify-start relative'}>
        <ExclamationTriangleIcon className={'w-4 h-4 text-red-500 shrink-0'} />
        <span className='text-xs text-red-500 font-medium'>Session expired!</span>
      </div>
      <ReauthenticateButton adAccountId={adAccount.id} />
    </div>
  );
};

const ReauthenticateButton: React.FC<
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
      weight={'outline'}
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
