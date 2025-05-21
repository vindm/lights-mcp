import React from 'react';
import { getSessionContext } from '#/src/api/session/index';
import { getSessionUnleashFlagsConfig } from '#/src/api/session/unleash';
import { BaseProviders, Providers } from '#/src/app/providers';
import { config } from '#/src/config';

export const WithProviders = (Component: any) => async (props: any) => {
  const context = await getSessionContext();
  const flagsConfig = await getSessionUnleashFlagsConfig({ context });

  return (
    <Providers session={context} flagsConfig={flagsConfig} analyticsApiKey={config.analyticsApiKey}>
      <Component {...props} />
    </Providers>
  );
};

export const WithBaseProviders = (Component: any) => async (props: any) => {
  const context = await getSessionContext();

  return (
    <BaseProviders session={context} analyticsApiKey={config.analyticsApiKey}>
      <Component {...props} />
    </BaseProviders>
  );
};
