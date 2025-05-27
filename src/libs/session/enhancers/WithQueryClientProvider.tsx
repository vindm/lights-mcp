import React from 'react';
import { QueryClientProvider } from '#/src/libs/queryClient/QueryClientProvider';

export const WithQueryClientProvider = (Component: any) => (props: any) => {
  return (
    <QueryClientProvider>
      <Component {...props} />
    </QueryClientProvider>
  );
};
