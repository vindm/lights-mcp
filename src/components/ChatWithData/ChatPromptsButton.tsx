import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { Button } from '#/packages/ui';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { PromptTemplatesModal } from '#/src/components/ChatWithData/PromptTemplatesModal';

export const ChatPromptsButton = (props) => {
  const { templates } = useChatWithDataContext();
  const [showPromptTemplates, setShowPromptTemplates] = useState(false);
  return (
    <div className={'relative'}>
      <PromptTemplatesModal
        show={showPromptTemplates}
        onClose={() => setShowPromptTemplates(false)}
      />
      <Button
        icon={AdjustmentsHorizontalIcon}
        size='sm'
        color={'neutral'}
        weight={'ghost'}
        noBorder
        className={'bg-transparent border-primary-2 text-gray-600'}
        tip={'Edit prompts - Admin only'}
        onClick={() => setShowPromptTemplates(true)}
      />
      {templates && (
        <span className='absolute top-0 right-0 h-2 w-2 bg-yellow-500 rounded-full ring ring-neutral-1'></span>
      )}
    </div>
  );
};
