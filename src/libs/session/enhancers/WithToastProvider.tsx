import React from 'react';
import { ToastifyProvider } from '#/src/libs/toastify/toastify';

export const WithToastProvider = (Component: any) => (props: any) => {
  return (
    <ToastifyProvider>
      <Component {...props} />
    </ToastifyProvider>
  );
};
