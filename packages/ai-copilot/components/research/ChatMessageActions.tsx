import {
  ArrowPathIcon,
  CheckCircleIcon,
  HandThumbDownIcon,
  HandThumbUpIcon,
  ShareIcon,
  Square2StackIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { ResearchShareButton } from '#/packages/ai-copilot/components/research/ChatShareButton';
import { Button, classNames } from '#/packages/ui';

export const ChatActionButton = ({ id, title, icon, tip, onClick, ...rest }) => {
  return (
    <Button
      key={id}
      size='sm'
      icon={icon}
      color='white'
      weight='outline'
      className={classNames('w-fit rounded-full p-1.5', rest.children ? 'pl-2.5 pr-3' : '')}
      aria-label={title}
      tip={!tip || typeof tip === 'string' ? { content: title } : tip}
      onClick={onClick}
      {...rest}
    />
  );
};
export const ChatMessageActions = (props) => {
  const { chatId, message, isCopied, copyTip, handleCopy, onResponseClick, onResponseRegenerate } =
    props;

  return (
    <div className={'flex items-center flex-1 gap-1'}>
      <ChatActionButton
        id='copy'
        title='Copy response'
        icon={isCopied ? CheckCircleIcon : Square2StackIcon}
        tip={{ content: copyTip?.title || 'Copy response' }}
        onClick={handleCopy}
      />
      <ChatActionButton
        id='report-good'
        title='Report good response'
        isActive={message.isBadResponse === false}
        icon={HandThumbUpIcon}
        tip={{ content: 'Good response' }}
        onClick={() => {
          onResponseClick?.(message, false);
        }}
      />
      <ChatActionButton
        id='report-bad'
        title='Report bad response'
        icon={HandThumbDownIcon}
        isActive={message.isBadResponse === true}
        tip={{ content: 'Bad response' }}
        onClick={() => {
          onResponseClick?.(message, true);
        }}
      />
      <ChatActionButton
        id='regenerate'
        title='Try again'
        icon={ArrowPathIcon}
        tip={{ content: 'Try again' }}
        onClick={() => onResponseRegenerate?.(message)}
      />
      <ResearchShareButton
        id={chatId}
        icon={ShareIcon}
        buttonClassName={'w-fit rounded-full'}
        buttonProps={{
          size: 'sm'
          // color: 'primary',
          // weight: 'solid'
        }}
        label={'Share'}
      />
    </div>
  );
};
