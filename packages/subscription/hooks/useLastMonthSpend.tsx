import { useAnswerQuery } from '#/packages/workspace/queries/useAnswerQuery';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const useLastMonthSpend = () => {
  const [workspace] = useWorkspace();
  const adsAccountIds = workspace?.adsAccount.map((adsAccount) => adsAccount.id);
  const { data: lastMonthSpend, isLoading } = useAnswerQuery({
    adsAccountIds,
    enabled: Boolean(adsAccountIds?.length),
    timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
    period: null
  });

  const sum = lastMonthSpend?.result?.[0]?.spend || 0;

  return { sum, isLoading };
};
