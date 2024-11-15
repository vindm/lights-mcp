import React, { useState } from 'react';
import { ChatMessage } from '#/src/components/ChatWithData/ChatMessage';
import { IChatAction, IChatMessage } from '#/src/components/ChatWithData/types';

interface MessageDisplayProps {
  message: IChatMessage;
  isLast: boolean;
  onActionsApply: (message: IChatMessage, actions: IChatAction[]) => void;
  onActionsRevert?: (message: IChatMessage) => void;
  onBadResponseClick?: (message: IChatMessage, isBadResponse: boolean) => void;
  onResponseRegenerate?: (message: IChatMessage) => void;
}

export function MessageDisplay({
  message,
  isLast,
  onActionsApply,
  onActionsRevert,
  onBadResponseClick,
  onResponseRegenerate
}: MessageDisplayProps) {
  const [selectedActions, setSelectedActions] = useState<number[]>(
    message.actions?.map((_, index) => index) || []
  );

  const handleActionChange = (actionIndex: number) => {
    setSelectedActions((prev) =>
      prev.includes(actionIndex)
        ? prev.filter((index) => index !== actionIndex)
        : [...prev, actionIndex]
    );
  };

  const handleApplyActions = () => {
    if (message.actions) {
      const actionsToApply = selectedActions.map((index) => message.actions![index]);
      onActionsApply(message, actionsToApply);
    }
  };

  const handleRevert = () => {
    onActionsRevert?.(message);
  };

  return (
    <ChatMessage
      message={message}
      isLast={isLast}
      loading={Boolean(message.isUpdating)}
      chatStatus={message.isUpdating ? message.status : null}
      selectedActions={selectedActions}
      onActionClick={handleApplyActions}
      onActionChange={handleActionChange}
      onResponseRegenerate={onResponseRegenerate}
      onRevert={handleRevert}
      onBadResponseClick={onBadResponseClick}
    />
  );
}
