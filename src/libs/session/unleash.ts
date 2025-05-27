import { IToggle, getFrontendFlags } from '@unleash/nextjs';
import { SessionContext } from '#/src/libs/session/index';

export type SessionUnleashContext = SessionContext;
export type SessionUnleashFlagsConfig = {
  bootstrap: IToggle[];
  context: SessionUnleashContext;
};

export const getSessionUnleashFlagsConfig = async ({
  context
}: {
  context: SessionUnleashContext;
}): Promise<SessionUnleashFlagsConfig> => {
  let frontendFlags;
  try {
    frontendFlags = await getFrontendFlags({ context });
  } catch (e) {
    console.error('catched', e);
  }

  const flagsConfig: SessionUnleashFlagsConfig = {
    bootstrap: frontendFlags?.toggles || [],
    context
  };

  return flagsConfig;
};
