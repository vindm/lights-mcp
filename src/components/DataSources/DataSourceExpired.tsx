import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import { Badge } from '#/packages/ui/src/components/Badge/Badge';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AdsAccount, Workspace } from '#/src/types/Workspace';
import { fbLogin } from '#/src/utils/loginToFacebook';

export const DataSourceExpired: React.FC<{
  adAccount?: AdsAccount;
}> = (props) => {
  const { adAccount, ...rest } = props;

  return (
    <div className='w-full flex gap-4 items-center justify-between relative'>
      {/*<Badge color={'callout'}>*/}
      <div className={'flex gap-2.5 items-center justify-start relative p-2.5'}>
        <ExclamationTriangleIcon className={'w-5 h-5 text-callout-8 shrink-0'} />
        <span className={'text-xs text-callout-8 font-semibold'}>Session expired</span>
      </div>
      {/*</Badge>*/}
      <ReauthenticateButton {...rest} adAccountId={adAccount.id} />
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
