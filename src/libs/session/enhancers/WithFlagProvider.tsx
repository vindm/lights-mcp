import React from 'react';
import { getSessionContext } from '#/src/libs/session';
import { getSessionUnleashFlagsConfig } from '#/src/libs/session/unleash';
import { FlagProvider } from '#/src/libs/unleash/FlagProvider';

export const WithFlagProvider = (Component: any) => async (props: any) => {
  const context = await getSessionContext();
  const flagsConfig = await getSessionUnleashFlagsConfig({ context });

  return (
    <FlagProvider flagsConfig={flagsConfig}>
      <Component {...props} />
    </FlagProvider>
  );
};
