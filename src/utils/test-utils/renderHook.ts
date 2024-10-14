import {
  RenderHookOptions,
  RenderHookResult,
  renderHook as rtlRenderHook
} from '@testing-library/react';
import { FC, PropsWithChildren } from 'react';
import { withMockedProviders } from './withMockedProviders';

export const renderHook = <R, P>(
  hook: (RroPs: R) => P,
  options?: RenderHookOptions<R>
): RenderHookResult<P, R> => {
  const wrapper: FC<PropsWithChildren> = ({ children }) => withMockedProviders(children);

  return rtlRenderHook(hook, { wrapper, ...options });
};
