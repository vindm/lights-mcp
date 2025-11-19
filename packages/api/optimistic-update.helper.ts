import { QueryClient, QueryKey } from '@tanstack/react-query';

export type OptimisticMutationContext<TQueryData> = {
  queryKey: QueryKey;
  previousData?: TQueryData;
};

type OptimisticMutationOptions<TQueryData, TVariables> = {
  queryClient: QueryClient;
  getQueryKey: (variables: TVariables) => QueryKey;
  updateQueryData: (
    currentData: TQueryData | undefined,
    variables: TVariables
  ) => TQueryData | undefined;
};

export const createOptimisticMutationHandlers = <TQueryData, TVariables>({
  queryClient,
  getQueryKey,
  updateQueryData
}: OptimisticMutationOptions<TQueryData, TVariables>) => {
  const onMutate = async (
    variables: TVariables
  ): Promise<OptimisticMutationContext<TQueryData>> => {
    const queryKey = getQueryKey(variables);

    await queryClient.cancelQueries({ queryKey });

    const previousData = queryClient.getQueryData<TQueryData>(queryKey);

    queryClient.setQueryData<TQueryData | undefined>(queryKey, (current) =>
      updateQueryData(current, variables)
    );

    return { queryKey, previousData };
  };

  const onError = (
    _error: unknown,
    _variables: TVariables,
    context?: OptimisticMutationContext<TQueryData>
  ) => {
    if (!context) {
      return;
    }

    queryClient.setQueryData<TQueryData | undefined>(context.queryKey, context.previousData);
  };

  return {
    onMutate,
    onError
  };
};
