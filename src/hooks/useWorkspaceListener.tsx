import { useEffect } from 'react';
import { useAnalytics } from '#/src/app/analytics';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspaceTimezone } from '#/src/context/session/hooks/useWorkspaceTimezone';

export const useWorkspaceListener = () => {
  const [workspace] = useWorkspace();
  const analytics = useAnalytics();

  useWorkspaceTimezone(workspace.id);

  useEffect(() => {
    if (workspace) {
      analytics.group(workspace.id, { name: workspace.name, website: workspace.website });
    }
  }, [analytics, workspace]);
};
