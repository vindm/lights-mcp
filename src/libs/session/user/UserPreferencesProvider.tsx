'use client';
import React, { createContext, startTransition, useCallback, useState } from 'react';

import { useWorkspaceLatestSelectedAdsAccountId } from '#/packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ResearchEffort } from '#/packages/ai-copilot/types';
import {
  Prefs,
  updateWorkspacePreferencesAction
} from '#/src/libs/session/workspace/workspacePreferences';

export const useSetWorkspacePreferences = () => {
  return useCallback((prefs: Partial<Prefs>) => {
    startTransition(async () => {
      await updateWorkspacePreferencesAction(prefs);
    });
  }, []);
};

export const UserPreferencesContext = createContext<{
  adsAccountIds?: string[];
  setAccountIds: (adsAccountIds: string[]) => void;

  researchEffort: ResearchEffort;
  setResearchEffort: (researchEffort: ResearchEffort) => void;
}>({});

export const UserPreferencesProvider = ({
  children,
  adsAccountIds: initialAdsAccountIds,
  researchEffort: initialResearchEffort
}) => {
  const setPrefs = useSetWorkspacePreferences();
  const setLatestSelectedAdsAccountId = useWorkspaceLatestSelectedAdsAccountId();

  const [adsAccountIds, setAccountIds] = useState<AdsAccount['id'][]>(initialAdsAccountIds || []);
  const handleAccountsChange = useCallback(
    (adsAccountIds: string[]) => {
      setPrefs({ adsAccountIds });
      setLatestSelectedAdsAccountId(adsAccountIds[0]);
      setAccountIds(adsAccountIds);
    },
    [setLatestSelectedAdsAccountId, setPrefs, setAccountIds]
  );

  const [researchEffort, setResearchEffort] = useState<ResearchEffort>(
    initialResearchEffort || ResearchEffort.MINIMAL
  );
  const handleEffortChange = useCallback(
    (researchEffort: ResearchEffort) => {
      setPrefs({ researchEffort });
      setResearchEffort(researchEffort);
    },
    [setResearchEffort, setPrefs]
  );

  const userPreferences = {
    adsAccountIds,
    setAccountIds: handleAccountsChange,
    researchEffort,
    setResearchEffort: handleEffortChange
  };

  return (
    <UserPreferencesContext.Provider value={userPreferences}>
      {children}
    </UserPreferencesContext.Provider>
  );
};
