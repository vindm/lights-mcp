'use client';

import isEqual from 'lodash.isequal';
import { useRouter } from 'next/navigation';
import {
  Dispatch,
  SetStateAction,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { useAnalytics } from '#/packages/analytics';
import { deepDiffMapper } from '#/packages/model/hooks/AdBreakdownModel/compareModelsValue';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { config } from '#/src/config';
import { useNavigationDefender } from '#/src/libs/session/enhancers/NavigationDefender';
import { useCreateContentItems } from '../hooks/useCreateContentItems';
import { useUserClickDetect } from '../hooks/useUserClickDetect';
import {
  useUpdateContentItemNameAndDescriptionMutation,
  useUpdateContentItemSpecsMutation
} from '../queries/useContentItemMutation';
import { ContentItem, ContentItemType } from '../types';
import { isFolderContentItem } from '../utils/type';

const IS_DEV = !config.isProduction;

export const ReportContext = createContext<{
  saveDataWithAnalytics: ({ onSuccess }: { onSuccess?: () => void }) => void;
  noChangesMade: boolean;
  discardChanges: () => void;
  isDraft?: boolean;
  draftContentItem?: ContentItem | null;
  setDraftContentItem: Dispatch<SetStateAction<ContentItem | null>>;
  isContentItemCreating: boolean;
  candidateForSave?: AdBreakdownSpecs | null;
  type?: ContentItemType;
  pendingName?: string | null;
  setPendingName: (name: string | null) => void;
  pendingDescription?: string | null;
  setPendingDescription: (description: string | null) => void;
}>({
  saveDataWithAnalytics: () => {
    return;
  },
  noChangesMade: false,
  discardChanges: () => {
    return;
  },
  isDraft: false,
  draftContentItem: null,
  setDraftContentItem: () => {
    return;
  },
  isContentItemCreating: false,
  candidateForSave: null,
  type: undefined,
  pendingName: null,
  setPendingName: () => {
    return;
  },
  pendingDescription: null,
  setPendingDescription: () => {
    return;
  }
});

export const ReportContextProvider = ({
  type,
  children,
  uuid,
  candidateForSave,
  setCandidateForSave,
  data,
  resetModelValue,
  isDraft,
  parentId,
  childIdAfter,
  savedName,
  savedDescription
}: {
  type: ContentItemType;
  children: React.ReactNode;
  uuid: string;
  candidateForSave?: AdBreakdownSpecs | null;
  setCandidateForSave: (candidateForSave: AdBreakdownSpecs | null) => void;
  data: AdBreakdownSpecs;
  resetModelValue: (initialModelData: Partial<AdBreakdownSpecs> | undefined | null) => void;
  isDraft?: boolean;
  parentId?: string;
  childIdAfter?: string;
  savedName?: string;
  savedDescription?: string;
}) => {
  const analytics = useAnalytics();
  const navigate = useRouter();
  const [draftContentItem, setDraftContentItem] = useState<ContentItem | null>(null);

  const [pendingName, setPendingNameInternal] = useState<string | null>(savedName ?? null);
  const [pendingDescription, setPendingDescriptionInternal] = useState<string | null>(
    savedDescription ?? null
  );

  const hasInitializedRef = useRef(false);

  useEffect(() => {
    if (!hasInitializedRef.current && savedName !== undefined && pendingName === null) {
      setPendingNameInternal(savedName);
      hasInitializedRef.current = true;
    }
  }, [savedName, pendingName]);

  useEffect(() => {
    if (
      !hasInitializedRef.current &&
      savedDescription !== undefined &&
      pendingDescription === null
    ) {
      setPendingDescriptionInternal(savedDescription);
      hasInitializedRef.current = true;
    }
  }, [savedDescription, pendingDescription]);

  useEffect(() => {
    if (pendingName === null && pendingDescription === null) {
      hasInitializedRef.current = false;
    }
  }, [pendingName, pendingDescription]);

  const setPendingName = useCallback((name: string | null) => {
    setPendingNameInternal(name);
  }, []);

  const setPendingDescription = useCallback((description: string | null) => {
    setPendingDescriptionInternal(description);
  }, []);

  const { hasUserClicked, userInteractionBaseline } = useUserClickDetect<AdBreakdownSpecs>(
    useCallback(() => candidateForSave || data, [candidateForSave, data])
  );

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'report-context-provider',
    onCreated: useCallback(
      (data: ContentItem) => {
        analytics.track('contentItem.create', data);
        navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
      },
      [analytics, navigate]
    ),
    onReject: useCallback(() => {
      return;
    }, [])
  });

  const { setIsBlocked } = useNavigationDefender();
  const updateData = useUpdateContentItemSpecsMutation(uuid);
  const updateNameAndDescription = useUpdateContentItemNameAndDescriptionMutation(uuid);

  const noChangesMade = useMemo(() => {
    if (!hasUserClicked) {
      return true;
    }

    const hasNameChanged = pendingName !== null && pendingName !== savedName;
    const hasDescriptionChanged =
      pendingDescription !== null && pendingDescription !== savedDescription;

    if (hasNameChanged || hasDescriptionChanged) {
      return false;
    }

    if (!candidateForSave) {
      return true;
    }

    const baselineToCompare = userInteractionBaseline || data;
    const hasSpecsChanged = !isEqual(baselineToCompare, candidateForSave);

    if (hasSpecsChanged && IS_DEV) {
      console.warn(
        'Report config is updated: ',
        deepDiffMapper.map(baselineToCompare, candidateForSave),
        deepDiffMapper.compareValues(baselineToCompare, candidateForSave)
      );
    }

    return !hasSpecsChanged;
  }, [
    data,
    candidateForSave,
    hasUserClicked,
    userInteractionBaseline,
    pendingName,
    pendingDescription,
    savedName,
    savedDescription
  ]);

  useEffect(() => {
    if (!candidateForSave) {
      setIsBlocked(false);
      return;
    }

    setIsBlocked(!noChangesMade);
  }, [noChangesMade, candidateForSave, setIsBlocked]);

  const saveDataWithAnalytics = useCallback(
    async (props?: { onSuccess?: () => void }) => {
      const { onSuccess } = props || {};
      if (isDraft && candidateForSave) {
        return createContentItem({
          ...draftContentItem,
          type,
          parentId,
          specs: candidateForSave,
          childIdAfter
        });
      }

      const hasNameChanged = pendingName !== null && pendingName !== savedName;
      const hasDescriptionChanged =
        pendingDescription !== null && pendingDescription !== savedDescription;

      if (hasNameChanged || hasDescriptionChanged) {
        const nameToSave = pendingName ?? savedName ?? '';
        const descriptionToSave = pendingDescription ?? savedDescription ?? '';

        await updateNameAndDescription.mutateAsync({
          name: nameToSave,
          description: descriptionToSave
        });

        if (hasNameChanged) {
          analytics.track('contentItem.updateName', { id: uuid });
        }
        if (hasDescriptionChanged) {
          analytics.track('contentItem.updateDescription', { id: uuid });
        }

        setPendingName(null);
        setPendingDescription(null);
      }

      if (candidateForSave && Object.keys(candidateForSave).length > 0) {
        await updateData.mutateAsync(candidateForSave);
        analytics.track('contentItem.updateData', candidateForSave);
        setCandidateForSave(null);
      }

      onSuccess?.();
    },
    [
      isDraft,
      candidateForSave,
      createContentItem,
      updateData,
      updateNameAndDescription,
      analytics,
      setCandidateForSave,
      parentId,
      draftContentItem,
      childIdAfter,
      type,
      pendingName,
      pendingDescription,
      savedName,
      savedDescription,
      uuid
    ]
  );

  const discardChanges = useCallback(() => {
    resetModelValue(data);
    setCandidateForSave(null);
    setPendingName(null);
    setPendingDescription(null);
  }, [resetModelValue, data, setCandidateForSave]);

  // TODO: try to avoid useeffect and put right initial config
  useEffect(() => {
    if (Object.keys(data).length === 0 && !isDraft) {
      saveDataWithAnalytics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, candidateForSave, isDraft]);

  return (
    <ReportContext.Provider
      value={{
        saveDataWithAnalytics,
        noChangesMade,
        discardChanges,
        isDraft,
        draftContentItem,
        setDraftContentItem,
        isContentItemCreating,
        candidateForSave,
        type,
        pendingName,
        setPendingName,
        pendingDescription,
        setPendingDescription
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};

export const useReportContext = () => {
  return useContext(ReportContext);
};
