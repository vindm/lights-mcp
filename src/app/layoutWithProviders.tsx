import { getFrontendFlags } from '@unleash/nextjs';
import React from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { getUserId, getUserSid } from '#/src/api/session/user';
import { getSessionWorkspaceCreatedAt, getSessionWorkspaceId } from '#/src/api/session/workspace';
import Providers, { SessionProviders } from '#/src/app/providers';
import { SessionProvider } from '#/src/context/session/SessionContext';

export async function LayoutWithProviders({ children }: { children: React.ReactNode }) {
  const workspaceId = await getSessionWorkspaceId();
  const sessionId = await getUserSid();
  const userId = await getUserId();

  const session = { workspaceId };
  const unleashContext = {
    sessionId,
    userId,
    createdAt: workspaceId && sessionId && userId && (await getSessionWorkspaceCreatedAt()),
    ...session
  };

  let frontendFlags;
  try {
    frontendFlags = await getFrontendFlags({ context: unleashContext });
  } catch (e) {
    console.error('catched', e);
  }

  const flagsConfig = {
    bootstrap: frontendFlags?.toggles || [],
    context: unleashContext
  };

  return (
    <Providers session={session} flagsConfig={flagsConfig}>
      {children}
    </Providers>
  );
}

export async function LayoutWithSessionProviders({ children }: { children: React.ReactNode }) {
  const workspaceId = await getSessionWorkspaceId();
  const session = { workspaceId };

  return <SessionProviders session={session}>{children}</SessionProviders>;
}
