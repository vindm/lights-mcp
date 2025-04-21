import React from 'react';
import { AICopilotReportFlows } from '#/packages/ai-copilot/components/ChatWithData';
import { CopilotChatWithAd } from '#/packages/ai-copilot/components/CopilotChatWithAd';
import { CopilotChatWithReport } from '#/packages/ai-copilot/components/CopilotChatWithReport';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotType } from '#/packages/ai-copilot/types';

interface CopilotChatProps {
  onClose?: () => void;
  flow?: { id: AICopilotReportFlows };
}

export const CopilotChat: React.FC<CopilotChatProps> = (props) => {
  const { copilotType } = useCopilotType();

  switch (copilotType) {
    case CopilotType.REPORT:
      return <CopilotChatWithReport {...props} />;
    case CopilotType.AD:
      return <CopilotChatWithAd {...props} />;
  }
};
