import { format, subDays } from 'date-fns';
import { useWorkspaceAdSpend } from '#/packages/workspace/queries/useWorkspaceAdSpend';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const usePreviousMonthSpend = ({ invoiceDateStart }: { invoiceDateStart?: string }) => {
  const [workspace] = useWorkspace();
  const adsAccountIds = workspace?.adsAccount.map((adsAccount) => adsAccount.id);
  const end = invoiceDateStart
    ? format(new Date(Number(invoiceDateStart) * 1000), 'yyyy-MM-dd')
    : undefined;
  const start = invoiceDateStart
    ? format(subDays(new Date(Number(invoiceDateStart) * 1000), 30), 'yyyy-MM-dd')
    : undefined;

  const { data: lastMonthSpend, isLoading } = useWorkspaceAdSpend({
    adsAccountIds,
    enabled: Boolean(adsAccountIds?.length && end && start),
    timeRangeType: TIME_RANGE_TYPE.CUSTOM,
    period: {
      start,
      end
    }
  });

  const sum = lastMonthSpend?.result?.[0]?.spend || 0;

  return { sum, isLoading };
};
