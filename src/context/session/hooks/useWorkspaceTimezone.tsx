import { getLocalTimeZone } from '@internationalized/date';
import { useEffect } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspaceMutation } from '#/src/queries/useWorkspaceQuery';

export const useWorkspaceTimezone = () => {
  const mutation = useWorkspaceMutation();
  const [workspace] = useWorkspace();
  const timezone = getLocalTimeZone();

  useEffect(() => {
    if (workspace?.id && !workspace?.timezone) {
      mutation.mutate({ workspaceId: workspace?.id, workspaceData: { timezone } });
    }
  }, [workspace, timezone]);
};
