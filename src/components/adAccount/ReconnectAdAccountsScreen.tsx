'use client';
import AuthenticationLayout from '../auth/AuthenticationLayout';
import { classNames } from '../../utils/classNames';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { platformOptions } from "#/src/constants/PlatformOptions";
import { useMutation } from '@tanstack/react-query';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { useEffect, useState } from 'react';
import { Workspace } from '../../types/Workspace';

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
    FB.login((resp: any) => {
      if (resp.status === 'connected') {
        res(resp);
      } else {
        rej(resp);
      }
    })
  );
};

export default function ReconnectAdAccountsScreen() {
  const [workspace, setWorkspace] = useWorkspace();

  // first try to login with facebook
  const metaAccounts = useGetMetaAccounts()
  const [automaticReconnectFbCompleted, setAutomaticReconnectFbCompleted] =
    useState<boolean>(false);
  useEffect(() => {
    metaAccounts.filter(it => it.expiredSession).map(it => {
      // TODO: check if you are admin of the account.
      fbGetLoginStatus().then((resp) => {

        // update ad account with new access token
        return reauthenticateAdAccount({
          workspaceId: workspace!.id!,
          accountId: it.id,
          accessToken: resp.authResponse.accessToken
        })
          .then((workspace) => {
            setWorkspace(workspace)
          });
      }).catch((err) => {
        console.error(err)
        // navigate to login
        setAutomaticReconnectFbCompleted(true)
      })
    })
  }, [metaAccounts, workspace, setWorkspace])

  const reauthenticate = useMutation({
    mutationFn: async (accountId: string) => {
      const response: any = await fbLogin()
      return await reauthenticateAdAccount({
        workspaceId: workspace!.id,
        accountId,
        accessToken: response.authResponse.accessToken
      })
    },
    onSuccess: (workspace: Workspace) => {
      setWorkspace(workspace)
    }
  })

  if (!automaticReconnectFbCompleted) {
    return (
      <AuthenticationLayout
        header='Reconnect with your ad accounts'
        description='Your ad account have an expired session, and we need to reconnect'
      >
        Automatic reauthenticating...
      </AuthenticationLayout>
    );
  }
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
          const adAccountProperty = platformOptions.find(it => it.value == item.type)!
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
  const workspace = useWorkspace()[0]
  return workspace?.adsAccount?.filter((adAccount) => adAccount.type === "META") || []
}
