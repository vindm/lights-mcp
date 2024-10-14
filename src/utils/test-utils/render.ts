import { RenderOptions, render as rtlRender } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FC, PropsWithChildren, ReactNode } from 'react';
import { withMockedProviders } from './withMockedProviders';

export const render = (ui: ReactNode, options?: RenderOptions) => {
  const user = userEvent.setup();
  const wrapper: FC<PropsWithChildren> = ({ children }) => withMockedProviders(children);

  return { user, ...rtlRender(ui, { wrapper, ...options }) };
};
