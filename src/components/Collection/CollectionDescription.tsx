import React from 'react';
import { ContentItemDescription } from '#/packages/content-items/components/ContentItemDescription';
import { useAmountOfFoldersAndReports } from '#/src/components/LatestBoards/useAmountOfFoldersAndReports';

export const CollectionDescription = (props) => {
  const amountOfChildrenResult = useAmountOfFoldersAndReports({
    children: props.children || [],
    publicChildren: props.publicChildren
  });

  return (
    <ContentItemDescription>
      {props?.description ? (
        <span dangerouslySetInnerHTML={{ __html: props?.description || '' }} />
      ) : null}
      {amountOfChildrenResult && props.description ? ' — ' : ''}
      {amountOfChildrenResult}
    </ContentItemDescription>
  );
};
