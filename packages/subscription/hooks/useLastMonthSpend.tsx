import { useWorkspaceAdSpend } from '#/packages/workspace/queries/useWorkspaceAdSpend';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const useLastMonthSpend = () => {
  const [workspace] = useWorkspace();

  const { data: lastMonthSpend, isLoading } = useWorkspaceAdSpend({
    adsAccounts: workspace?.adsAccount,
    enabled: Boolean(workspace?.adsAccount?.length),
    timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
    period: null
  });

  return { sum: lastMonthSpend || 0, isLoading };
};
