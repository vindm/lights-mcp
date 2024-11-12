import React from 'react';
import { ContentItemDescription } from '#/packages/content-item/components/ContentItemDescription';
import { useAmountOfFoldersAndReports } from '#/src/components/LatestBoards/useAmountOfFoldersAndReports';

export const CollectionDescription = (props) => {
  const amountOfChildrenResult = useAmountOfFoldersAndReports({
    children: props.children || [],
    publicChildren: props.publicChildren
  });

  return (
    <ContentItemDescription>
      {props?.description
        ? props?.description.replace(/<\/?[^>]+(>|$)/g, '').replace(/\n/g, '') || ''
        : null}
      {amountOfChildrenResult && props.description ? ' — ' : ''}
      {amountOfChildrenResult}
    </ContentItemDescription>
  );
};
