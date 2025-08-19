import { ChevronLeftIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { Button } from '#/packages/ui';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useContentItems } from './useContentItems';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';
import { useUpdateContentItemsChildren } from '../queries/useUpdateContentItemsChildren';
import { contentItemName, findParentPath, isFolderContentItem } from '../utils';

export const useBoardParentsDropMenu = ({
  defaultHiddenKeys,
  moveTo,
  id,
  setDropOpened
}: {
  defaultHiddenKeys: string[];
  moveTo?: boolean;
  id?: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
}) => {
  const isReportTypeModalEnabled = useFlag('superads.content-item.report-type-modal');

  const navigate = useRouter();
  const { contentItems, itemsParentMap, contentItemsMap } = useContentItems({});
  const { openFolder } = useOpenFolder();
  const { mutate: updateChildrens } = useUpdateContentItemsChildren();
  const { setActionAndContentItem } = useContentItemsActionsContext();
  const [isBoardParents, setBoardParents] = useState(false);

  const boardOptions = useMemo(
    () =>
      contentItems
        .filter((it) => isFolderContentItem(it))
        .sort((a, b) => (a?.updatedAt > b?.updatedAt ? -1 : 1))
        .map((it) => {
          const prevParentId = id ? itemsParentMap.get(id) : undefined;
          const contentItem = id ? contentItemsMap.get(id) : undefined;
          const parentPath = findParentPath(it.id, contentItems);

          if (
            (id && parentPath.includes(id)) ||
            it.id === prevParentId ||
            it.id === id ||
            contentItem?.children.includes(it.id)
          ) {
            return null;
          }

          return {
            id: it.id,
            label: <span className='max-w-40 truncate px-3'>{contentItemName(it)}</span>,
            onClick: () => {
              openFolder(it.id, true);

              if (moveTo && id) {
                if (!prevParentId) {
                  return;
                }

                const prevParent = contentItemsMap.get(prevParentId);
                const newParent = contentItemsMap.get(it.id);

                const prevParentChildren = prevParent?.children.filter((childId) => childId !== id);
                const newParentChildren = [...(newParent?.children || []), id];

                if (!prevParentChildren || !newParentChildren) {
                  return;
                }

                updateChildrens([
                  {
                    contentItemId: prevParentId,
                    children: prevParentChildren
                  },
                  { contentItemId: it.id, children: newParentChildren }
                ]);

                setDropOpened?.(false);
              } else {
                if (isReportTypeModalEnabled) {
                  setActionAndContentItem({
                    action: 'create',
                    id: it.id
                  });
                } else {
                  navigate.push(`/report/draft?parentId=${it.id}`);
                }
              }
            }
          };
        })
        .filter(Boolean),
    [
      contentItems,
      id,
      itemsParentMap,
      contentItemsMap,
      openFolder,
      moveTo,
      updateChildrens,
      setDropOpened,
      isReportTypeModalEnabled,
      setActionAndContentItem,
      navigate
    ]
  );

  const hiddenKeys = useMemo(
    () =>
      isBoardParents
        ? defaultHiddenKeys
        : (boardOptions.map((it) => it?.id).filter(Boolean) as string[]),
    [boardOptions, isBoardParents, defaultHiddenKeys]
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
              setBoardParents(false);
            }}
          />
          <span>Select board</span>
        </div>
      ),
      items: boardOptions
    }),
    [boardOptions]
  );

  return { boardParents, hiddenKeys, setBoardParents, isBoardParents };
};
