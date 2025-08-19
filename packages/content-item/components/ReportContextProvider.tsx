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
  useState
} from 'react';
import { useAnalytics } from '#/packages/analytics';
import { deepDiffMapper } from '#/packages/model/hooks/AdBreakdownModel/compareModelsValue';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { config } from '#/src/config';
import { useNavigationDefender } from '#/src/libs/session/enhancers/NavigationDefender';
import { useCreateContentItems } from '../hooks/useCreateContentItems';
import { useUpdateContentItemSpecsMutation } from '../queries/useContentItemMutation';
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
  candidateForSave: null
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
  childIdAfter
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
}) => {
  const analytics = useAnalytics();
  const navigate = useRouter();
  // TODO: Replace with Query Client provider
  const [draftContentItem, setDraftContentItem] = useState<ContentItem | null>(null);
  const [hasUserClicked, setHasUserClicked] = useState<boolean>(false);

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

  useEffect(() => {
    const handleClick = () => {
      setHasUserClicked(true);
    };

    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.addEventListener('click', handleClick);
      return () => {
        mainElement.removeEventListener('click', handleClick);
      };
    }
  }, []);

  const noChangesMade = useMemo(() => {
    if (!candidateForSave || !hasUserClicked) {
      const result = true;

      return result;
    }

    const result = isEqual(data, candidateForSave);

    if (!result && IS_DEV) {
      // eslint-disable-next-line no-console
      console.warn(
        'Report config is updated: ',
        deepDiffMapper.map(data, candidateForSave),
        deepDiffMapper.compareValues(data, candidateForSave)
      );
    }

    return result;
  }, [data, candidateForSave, hasUserClicked]);

  useEffect(() => {
    if (!candidateForSave) {
      setIsBlocked(false);
      return;
    }

    setIsBlocked(!noChangesMade);
  }, [noChangesMade, candidateForSave, setIsBlocked]);

  const saveDataWithAnalytics = useCallback(
    (props?: { onSuccess?: () => void }) => {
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

      if (candidateForSave && Object.keys(candidateForSave).length > 0) {
        return updateData.mutateAsync(candidateForSave).then(() => {
          analytics.track('contentItem.updateData', candidateForSave);
          setCandidateForSave(null);
          onSuccess?.();
        });
      }
    },
    [
      isDraft,
      candidateForSave,
      createContentItem,
      updateData,
      analytics,
      setCandidateForSave,
      parentId,
      draftContentItem,
      childIdAfter,
      type
    ]
  );

  const discardChanges = useCallback(() => {
    resetModelValue(data);
    setCandidateForSave(null);
  }, [resetModelValue, data, setCandidateForSave]);

  // TODO: try to avoid useeffect and put right initial config
  useEffect(() => {
    if (Object.keys(data).length === 0 && !isDraft) {
      saveDataWithAnalytics();
    }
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
        candidateForSave
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};

export const useReportContext = () => {
  return useContext(ReportContext);
};
