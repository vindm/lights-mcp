import React from 'react';
import { QueryClientProvider } from '#/src/libs/queryClient/QueryClientProvider';
import { Enhancer } from '#/src/utils/enhance';

export const WithQueryClientProvider: Enhancer = (Component) => (props) => {
  return (
    <QueryClientProvider>
      <Component {...props} />
    </QueryClientProvider>
  );
};
