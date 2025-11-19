import React from 'react';
import { RelatedTopics } from '#/packages/ai-copilot/components/research/RelatedTopics';

export const ChatMessageRelatedTopics = (props) => {
  const { topics, onSelect, initial } = props;

  return (
    <div className={'flex flex-col gap-2 mt-4 mb-4 pt-8 border-t'}>
      <RelatedTopics
        title={
          <h2
            className={
              'text-sm text-dark-700 font-medium whitespace-nowrap overflow-ellipsis px-4 py-2'
            }
          >
            Related topics
          </h2>
        }
        expanded
        initial={initial}
        relatedTopics={topics.map((prompt) => ({ prompt }))}
        selectSuggestion={onSelect}
      />
    </div>
  );
};
