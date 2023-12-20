import React from 'react';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import { NodeModel } from '@minoru/react-dnd-treeview';

export const Placeholder = ({ depth }: { depth: number; node: NodeModel<ContentItemTreeItem> }) => {
  const left = depth * 24;
  return (
    <div
      className='bg-primary-5 h-0.5 absolute -translate-y-2/4 right-0 top-0;'
      style={{ left }}
    ></div>
  );
};
