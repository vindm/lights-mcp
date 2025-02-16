import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspaceTimezone } from '#/src/context/session/hooks/useWorkspaceTimezone';

export const useWorkspaceListener = () => {
  const [workspace] = useWorkspace();
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  useWorkspaceTimezone();

  useEffect(() => {
    if (workspace) {
      analytics.group(workspace.id, {
        name: workspace.name,
        website: workspace.website,
        industry: workspace.industry,
        subscriptionType: subscription?.type,
        subscriptionPaid: subscription?.paid,
        subscriptionCost: subscription?.subscriptionCost,
        subscriptionStatus: subscription?.status
      });
    }
  }, [analytics, workspace, subscription]);
};
