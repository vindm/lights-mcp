import { getLocalTimeZone } from '@internationalized/date';
import { useEffect } from 'react';
import { useWorkspaceMutation } from '#/packages/workspace/queries/useWorkspaceMutation';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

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
