import { RenderOptions, render as rtlRender } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FC, PropsWithChildren, ReactNode } from 'react';
import { WithMockedProvidersOpts, withMockedProviders } from './withMockedProviders';

export const render = (ui: ReactNode, options?: RenderOptions & WithMockedProvidersOpts) => {
  const user = userEvent.setup();
  const { flags, unleashDefaultValue, ...restOptions } = options || {};

  const wrapper: FC<PropsWithChildren> = ({ children }) =>
    withMockedProviders(children, { flags, unleashDefaultValue });

  return { user, ...rtlRender(ui, { wrapper, ...restOptions }) };
};
