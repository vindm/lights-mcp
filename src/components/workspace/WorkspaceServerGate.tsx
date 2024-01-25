import React, { useContext } from 'react';
import { cookies } from 'next/headers';
import { QueryClient, dehydrate, HydrationBoundary, useQuery } from '@tanstack/react-query';

const getWorkspace = async ({ queryKey }) => {
  const [_key, workspaceId] = queryKey;

  const res = await fetch(process.env.BACKEND_BASE_URL + '/workspace/' + workspaceId, {
    credentials: 'include'
  });
  const data = await res.json();

  return data;
};

export async function WorkspaceServerGate(props: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  const workspaceId = cookies().get('workspaceId')?.value;

  await queryClient.prefetchQuery({
    queryKey: ['workspace', workspaceId],
    queryFn: getWorkspace
  });

  return <HydrationBoundary state={dehydrate(queryClient)}>{props.children}</HydrationBoundary>;
}
