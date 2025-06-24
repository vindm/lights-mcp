import React, { memo, useCallback } from 'react';
import { Key } from 'react-aria-components';
import { useUpdateContentItemSpecsMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { RichTextEditor } from '#/packages/ui/src/components/RichTextEditor';

export const CollectionText: React.FC<{
  id: Key;
  width?: number;
  height?: number;
  data?: ContentItem;
  publicMode?: boolean;
  allowsDragging?: boolean;
  resizingRowKey?: Key | null;
  resizingCellKey: Key | null;
}> = memo(({ id, data }) => {
  const content = (data?.specs as { content: string })?.content || '';
  const { mutate: updateSpecs } = useUpdateContentItemSpecsMutation(id as string);

  const handleContentChange = useCallback(
    (content: string) => {
      updateSpecs({
        content
      } as any);
    },
    [updateSpecs]
  );

  return (
    <div
      key={id}
      data-report-id={id}
      className={
        'group/report w-full flex flex-col rounded relative z-10 hover:z-[60] max-h-full bg-white justify-start'
      }
    >
      <RichTextEditor content={content} setContent={handleContentChange} debounceMs={1000} />
    </div>
  );
});
