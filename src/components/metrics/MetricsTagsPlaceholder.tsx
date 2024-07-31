import React from 'react';
import { Skeleton } from '#/packages/ui';

interface MetricsTagsPlaceholderProps {
  count?: number;
}

export const MetricsTagsPlaceholder: React.FC<MetricsTagsPlaceholderProps> = (props) => (
  <div className={'flex gap-2 flex-wrap'}>
    {new Array(props.count || 3).fill('').map((v, i) => (
      <Skeleton key={i} size={'sm'} width={'96px'} />
    ))}
  </div>
);
