'use server';
import { cookies } from 'next/headers';
import { ResearchEffort } from '#/packages/ai-copilot/types';
import { workspacePreferencesCookieName } from '../consts';
import { getSessionWorkspaceId } from './workspaceId';

export type Prefs = {
  adsAccountIds: string[];
  researchEffort: ResearchEffort;
};

export async function getWorkspacePreferences(): Promise<Prefs> {
  const cookieStore = await cookies();
  const workspaceId = await getSessionWorkspaceId();

  let parsed: Prefs = {
    adsAccountIds: [],
    researchEffort: ResearchEffort.LOW
  };

  const value = cookieStore.get(`${workspacePreferencesCookieName}-${workspaceId}`)?.value;

  try {
    if (value) {
      parsed = JSON.parse(value) as Prefs;
    }
  } catch (error) {
    console.warn('Unable to parse workspace prefs', error);
  }

  return parsed;
}

export async function setWorkspacePreferencesAction(prefs: Partial<Prefs>) {
  const cookieStore = await cookies();
  const workspaceId = await getSessionWorkspaceId();

  cookieStore.set(`${workspacePreferencesCookieName}-${workspaceId}`, JSON.stringify(prefs), {
    path: '/',
    expires: new Date(Date.now() + 12 * 30 * 24 * 60 * 60 * 1000)
  });
}

export async function updateWorkspacePreferencesAction(prefs: Partial<Prefs>) {
  const prev = await getWorkspacePreferences();

  return setWorkspacePreferencesAction({
    ...prev,
    ...prefs
  });
}
