import { useFlag } from '@unleash/nextjs';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';

export const useCreateReport = () => {
  const isReportTypeModalEnabled = useFlag('superads.content-item.report-type-modal');
  const { setActionAndContentItem } = useContentItemsActionsContext();
  const navigate = useRouter();

  const createReport = useCallback(
    (parentId?: string) => {
      if (!parentId) {
        return;
      }

      if (isReportTypeModalEnabled) {
        setActionAndContentItem({
          action: 'create',
          id: parentId
        });
      } else {
        navigate.push(`/report/draft?parentId=${parentId}`);
      }
    },
    [isReportTypeModalEnabled, setActionAndContentItem, navigate]
  );

  return { createReport };
};
