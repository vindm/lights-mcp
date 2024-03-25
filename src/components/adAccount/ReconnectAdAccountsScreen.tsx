'use client';
import { useMutation } from '@tanstack/react-query';
import { classNames } from '#/packages/ui';
import AuthenticationLayout from '../auth/AuthenticationLayout';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { Workspace } from '../../types/Workspace';
import fbLoginConfig from '#/src/config/fbLoginConfig';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

declare const FB: any;

type FacebookData = {
  authResponse: {
    accessToken: string;
    userID: string;
    expiresIn: number;
    signedRequest: string;
    graphDomain: string;
    data_access_expiration_time: number;
  };
  status: 'connected' | 'not_authorized' | 'unknown';
};

const fbGetLoginStatus = (): Promise<FacebookData> => {
  return new Promise((res, rej) =>
    FB.getLoginStatus((resp: any) => {
      if (resp.status === 'connected') {
        res(resp);
      } else {
        rej(resp);
      }
    })
  );
};

const fbLogin = () => {
  return new Promise((res, rej) =>
    FB.login(
      (resp: any) => {
        if (resp.status === 'connected') {
          res(resp);
        } else {
          rej(resp);
        }
      },
      { scope: fbLoginConfig.scope }
    )
  );
};

export default function ReconnectAdAccountsScreen() {
  const [workspace, setWorkspace] = useWorkspace();
  const platformOptions = usePlatformOptions();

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

  if (!workspace) {
    return <div>Something went wrong, no workspace selected that should not happen</div>;
  }
  return (
    <AuthenticationLayout
      header='Reconnect with your ad accounts'
      description='Your ad account have an expired session, and we need to reconnect'
    >
      <ul role='list' className='ml-1 w-full'>
        {workspace.adsAccount.map((item) => {
          const adAccountProperty = platformOptions.find((it) => it.value == item.type)!;
          return (
            <li key={item.id} className={classNames('w-full')}>
              <div
                onClick={() => reauthenticate.mutate(item.type)}
                className={classNames(
                  'text-gray-700 ',
                  'w-full group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                )}
              >
                <img
                  src={adAccountProperty.imgSrc}
                  className={classNames(
                    'text-gray-400 group-hover:text-indigo-600',
                    'h-6 w-6 shrink-0'
                  )}
                  aria-hidden='true'
                />
                {item.adsAccountName} ({item.adsAccountId})
                {item.expiredSession ? (
                  <button
                    className='hover:text-indigo-600 hover:bg-gray-50 ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-gray-600 ring-1 ring-inset ring-gray-200'
                    aria-hidden='true'
                    onClick={() => reauthenticate.mutate(item.id)}
                  >
                    Re-authenticate
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </AuthenticationLayout>
  );
}

function useGetMetaAccounts() {
  const workspace = useWorkspace()[0];
  return workspace?.adsAccount?.filter((adAccount) => adAccount.type === 'META') || [];
}
