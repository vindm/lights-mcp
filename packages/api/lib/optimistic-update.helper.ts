import { QueryClient, QueryKey } from '@tanstack/react-query';

export type OptimisticMutationContext = {
  queryKey: QueryKey;
  previousData?: unknown;
};

type QueryConfig<TVariables> = {
  getQueryKey: (variables: TVariables) => QueryKey;
  updateQueryData: (currentData: unknown, variables: TVariables) => unknown;
};

type OptimisticMutationOptions<TVariables> = {
  queryClient: QueryClient;
  queries: QueryConfig<TVariables>[];
};

export const createOptimisticMutationHandlers = <TVariables>({
  queryClient,
  queries
}: OptimisticMutationOptions<TVariables>) => {
  const onMutate = async (variables: TVariables): Promise<OptimisticMutationContext[]> => {
    const queryKeys = queries.map((query) => query.getQueryKey(variables));
    await Promise.all(queryKeys.map((key) => queryClient.cancelQueries({ queryKey: key })));

    const contexts: OptimisticMutationContext[] = queries.map((query) => {
      const queryKey = query.getQueryKey(variables);
      const previousData = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (current: unknown) =>
        query.updateQueryData(current, variables)
      );

      return { queryKey, previousData };
    });

    return contexts;
  };

  const onError = (
    _error: unknown,
    _variables: TVariables,
    context?: OptimisticMutationContext[]
  ) => {
    if (!context) {
      return;
    }

    context.forEach(({ queryKey, previousData }) => {
      queryClient.setQueryData(queryKey, previousData);
    });
  };

  return {
    onMutate,
    onError
  };
};
