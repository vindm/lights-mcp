import { useCallback, useRef } from 'react';
import { useQueryClient, useMutation, QueryKey } from '@tanstack/react-query';

export default function useStreamQueryFn(props: { url: string; queryKey: QueryKey }) {
  const { url, queryKey } = props;

  const queryClient = useQueryClient();
  const abortControllerRef = useRef<AbortController | null>();

  const { mutate, error, isLoading } = useMutation({
    mutationKey: queryKey,
    mutationFn: async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      const signal = controller.signal;
      abortControllerRef.current = controller;

      for await (const token of getCompletion(url, signal)) {
        queryClient.setQueryData<string>(queryKey, (prev) => (prev ? prev + token : token));
      }
      abortControllerRef.current = null;
    }
  });

  const queryFn = useCallback(async () => {
    await mutate();
    return '';
  }, [mutate]);

  return { queryFn, error, isLoading };
}

async function* getCompletion(url: string, signal?: AbortSignal) {
  const res = await fetch(url, {
    method: 'GET',
    signal
  });

  const reader = res.body?.getReader();
  if (!reader) throw new Error('No reader');
  const decoder = new TextDecoder();

  let i = 0;
  while (i < 1000) {
    i++;
    const { done, value } = await reader.read();
    if (done) return;
    const token = decoder.decode(value);
    yield token;

    if (signal?.aborted) {
      await reader.cancel();
      return;
    }
  }
}
