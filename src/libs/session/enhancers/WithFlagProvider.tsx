import React from 'react';
import { getSessionContext } from '#/src/libs/session';
import { getSessionUnleashFlagsConfig } from '#/src/libs/session/unleash';
import { FlagProvider } from '#/src/libs/unleash/FlagProvider';
import { Enhancer } from '#/src/utils/enhance';

export const WithFlagProvider: Enhancer = (Component) => async (props) => {
  const context = await getSessionContext();
  const flagsConfig = await getSessionUnleashFlagsConfig({ context });

  return (
    <FlagProvider flagsConfig={flagsConfig}>
      <Component {...props} />
    </FlagProvider>
  );
};
