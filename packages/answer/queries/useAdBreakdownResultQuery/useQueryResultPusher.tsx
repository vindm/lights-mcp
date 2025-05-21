import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import pusher from '#/src/libs/pusher/pusher';

export function useQueryResultPusher(workflowId?: string, queryKey?: any[]) {
  const queryClient = useQueryClient();
  return useEffect(() => {
    if (workflowId && queryKey) {
      const channel = pusher.subscribe(workflowId);
      const unsubscribe = () => {
        channel.unbind('job.status');
        pusher.unsubscribe(workflowId);
      };
      channel.bind('job.status', (data: AdBreakdownResult) => {
        queryClient.setQueryData(queryKey!, () => data);
        if (data.completed) {
          unsubscribe();
          queryClient.invalidateQueries({ queryKey });
        }
      });

      return unsubscribe;
    }
  }, [workflowId, queryKey]);
}
