'use client';
import { useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { Key } from 'react-aria-components';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem, isTextContentItem } from '#/packages/content-item/utils/type';
import { Board } from '#/src/components/Collection/Board/Board/Board';
import { BoardContextProvider } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { IBoardItem, IBoardRow } from '#/src/components/Collection/Board/types';
import { useBoardLayoutState } from '#/src/components/Collection/Board/useBoardLayoutState';
import { useBoardTreeData } from '#/src/components/Collection/Board/useBoardTreeData';
import { CollectionFolder } from '#/src/components/Collection/CollectionFolders';
import { CollectionReport } from '#/src/components/Collection/CollectionReport';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { CollectionText } from './CollectionText';

export const CollectionReports: React.FC<{
  boardId: ContentItem['id'];
  items: ContentItem['id'][];
  getItemData: (id: Key) => ContentItem | undefined;
  layout?: IBoardRow[];
  onLayoutChange?: (config: { layout: IBoardRow[]; children: Key[] }) => void;
  isLoading?: boolean;
  isTemp?: boolean;
  publicMode?: boolean;
  forceShowPublicStatus?: boolean;
}> = (props) => {
  const {
    layout,
    items,
    getItemData,
    onLayoutChange,
    boardId,
    publicMode,
    forceShowPublicStatus,
    isLoading,
    isTemp
  } = props;

  const navigate = useRouter();
  const pageWidth = usePageMainSize().width;
  const { createContentItem } = useCreateContentItems({});
  const boardState = useBoardLayoutState();

  const { tree } = useBoardTreeData<ContentItem>({
    initialItems: isLoading ? undefined : items,
    initialLayout: layout,
    enabledSync: !(
      isLoading ||
      boardState.draggingKeys?.length ||
      boardState.resizingCellKey ||
      boardState.resizingRowKey
    ),
    getItemData,
    onChange: publicMode || isLoading || isTemp ? undefined : onLayoutChange
  });

  const renderItem = useCallback(
    (renderProps: IBoardItem) => {
      return isFolderContentItem(renderProps.data) ? (
        <CollectionFolder {...renderProps} />
      ) : isTextContentItem(renderProps.data) ? (
        <CollectionText {...renderProps} width={renderProps.width} />
      ) : (
        <CollectionReport {...renderProps} width={renderProps.width} />
      );
    },
    [pageWidth]
  );

  return (
    <BoardContextProvider
      tree={tree}
      {...boardState}
      boardId={boardId}
      disabled={publicMode}
      publicMode={publicMode}
      createItem={(args) => {
        if (args.type === ContentItemType.TEXT) {
          return createContentItem(args);
        }

        return navigate.push(
          `/report/draft?parentId=${boardId}${args.childIdAfter ? `&childIdAfter=${args.childIdAfter}` : ''}`
        );
      }}
      forceShowPublicStatus={forceShowPublicStatus}
    >
      <Board
        boardId={boardId}
        className={'-mt-6 sm:-mt-8'}
        width={pageWidth}
        getItemData={getItemData}
        renderItem={renderItem}
      />
    </BoardContextProvider>
  );
};
