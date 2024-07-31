import { useEffect } from 'react';
import { useAnalytics } from '#/src/app/analytics';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const useWorkspaceAnalyticsListener = () => {
  const [workspace] = useWorkspace();
  const analytics = useAnalytics();

  useEffect(() => {
    if (workspace) {
      analytics.group(workspace.id, { name: workspace.name, website: workspace.website });
    }
  }, [analytics, workspace]);
};
