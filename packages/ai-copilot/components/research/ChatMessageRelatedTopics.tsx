import React from 'react';
import { RelatedTopics } from '#/packages/ai-copilot/components/research/RelatedTopics';

export const ChatMessageRelatedTopics = (props) => {
  const { topics, onSelect, initial } = props;

  return (
    <div className={'flex flex-col gap-2 mt-4 mb-4 pt-4 border-t'}>
      <h2 className={'text-[16px]'}>Related topics</h2>
      <RelatedTopics
        initial={initial}
        relatedTopics={topics.map((prompt) => ({ prompt }))}
        selectSuggestion={onSelect}
      />
    </div>
  );
};
