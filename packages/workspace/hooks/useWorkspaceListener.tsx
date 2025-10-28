import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useWorkspaceTimezone } from '#/src/libs/session/workspace/useWorkspaceTimezone';

export const useWorkspaceListener = () => {
  const [workspace] = useWorkspace();
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  useWorkspaceTimezone();

  useEffect(() => {
    if (workspace) {
      analytics.group(workspace.id, {
        $name: workspace.name,
        website: workspace.website,
        industry: workspace.industry,
        subscriptionType: subscription?.type,
        subscriptionPaid: subscription?.paid,
        subscriptionCost: subscription?.subscriptionCost,
        subscriptionStatus: subscription?.status,
        workspace_created: workspace.createdAt
      });
    }
  }, [analytics, workspace, subscription]);
};
