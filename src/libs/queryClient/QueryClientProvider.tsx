'use client';
import { QueryClientProvider as BaseQueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';

export const QueryClientProvider = (props: any) => {
  return (
    <BaseQueryClientProvider client={getQueryClient()}>{props.children}</BaseQueryClientProvider>
  );
};
