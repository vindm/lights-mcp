import { useInfiniteQuery } from '@tanstack/react-query';
import { Chat } from '#/src/app/(dashboard)/adgen/types';
import backendHttpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

const PAGE_SIZE = 30;

export const useHistory = () => {
  const workspaceId = useWorkspaceId();

  return useInfiniteQuery<Chat[], Error>({
    queryKey: ['global-chats', workspaceId],
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.flat().length : undefined,
    queryFn: ({ pageParam = 0, queryKey }) =>
      backendHttpClient.get(
        `/adgen/copilot/chats/workspace/${queryKey[1]}?limit=${PAGE_SIZE}&offset=${pageParam}`
      )
  });
};
