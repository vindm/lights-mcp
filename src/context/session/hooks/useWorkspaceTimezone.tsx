import { getLocalTimeZone } from '@internationalized/date';
import { useEffect } from 'react';
import { useWorkspaceMutation, useWorkspaceQuery } from '#/src/queries/useWorkspaceQuery';

export const useWorkspaceTimezone = (workspaceId: string | null) => {
  const mutation = useWorkspaceMutation();
  const { data: workspace } = useWorkspaceQuery(workspaceId, {});
  const timezone = getLocalTimeZone();

  useEffect(() => {
    if (workspace && workspaceId && !workspace?.timezone) {
      mutation.mutateAsync({ workspaceId, workspaceData: { timezone } });
    }
  }, [workspace, workspaceId, timezone]);
};
