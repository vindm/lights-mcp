import React from 'react';
import { ToastifyProvider } from '#/src/libs/toastify/toastify';
import { Enhancer } from '#/src/utils/enhance';

export const WithToastProvider: Enhancer = (Component) => (props) => {
  return (
    <ToastifyProvider>
      <Component {...props} />
    </ToastifyProvider>
  );
};
