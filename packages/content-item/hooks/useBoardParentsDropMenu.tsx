import { ChevronLeftIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Button } from '#/packages/ui';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useContentItems } from './useContentItems';
import { isFolderContentItem } from '../utils';
import { useCreateContentItems } from './useCreateContentItems';

export const useBoardParentsDropMenu = ({ defaultHiddenKeys }: { defaultHiddenKeys: string[] }) => {
  const navigate = useRouter();
  const { contentItems } = useContentItems({});
  const { openFolder } = useOpenFolder();
  const { createContentItem } = useCreateContentItems({
    onCreated: (data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }
  });

  const [creatingReport, setCreatingReport] = useState(false);
  const boardOptions = useMemo(
    () =>
      contentItems
        .filter((it) => isFolderContentItem(it))
        .sort((a, b) => (a?.updatedAt > b?.updatedAt ? -1 : 1))
        .map((it) => {
          return {
            id: it.id,
            label: <span className='max-w-40 truncate px-3'>{it.name || 'Untitled'}</span>,
            onClick: () => {
              openFolder(it.id, true);
              createContentItem({ isFolder: false, parentId: it.id });
            }
          };
        }),
    [contentItems]
  );

  const hiddenKeys = useMemo(
    () => (creatingReport ? defaultHiddenKeys : boardOptions.map((it) => it.id)),
    [boardOptions, creatingReport, defaultHiddenKeys]
  );

  const boardParents = useMemo(
    () => ({
      header: (
        <div className='flex items-center gap-1 -ml-2'>
          <Button
            size={'xs'}
            color={'neutral'}
            weight={'ghost'}
            icon={ChevronLeftIcon}
            className={'p-0 text-gray-500 -mt-0.5'}
            noBorder
            onClick={() => {
              setCreatingReport(false);
            }}
          />
          <span>Select board</span>
        </div>
      ),
      items: boardOptions
    }),
    [boardOptions]
  );

  return { boardParents, hiddenKeys, setCreatingReport, creatingReport };
};
