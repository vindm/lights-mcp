import { ReactNode, createContext, useContext } from 'react';
import { CopilotType } from '#/packages/ai-copilot/types';

interface CopilotTypeContextType {
  copilotType: CopilotType;
}

export const CopilotTypeContext = createContext<CopilotTypeContextType | undefined>(undefined);

export const CopilotTypeProvider: React.FC<{ children: ReactNode; copilotType: CopilotType }> = ({
  children,
  copilotType
}) => {
  return (
    <CopilotTypeContext.Provider value={{ copilotType }}>{children}</CopilotTypeContext.Provider>
  );
};

export const useCopilotType = () => {
  const context = useContext(CopilotTypeContext);

  if (context === undefined) {
    throw new Error('useCopilotType must be used within a CopilotTypeProvider');
  }

  return {
    copilotType: context.copilotType,
    isReportCopilot: context.copilotType === CopilotType.REPORT,
    isAdCopilot: context.copilotType === CopilotType.AD,
    isGlobalCopilot: context.copilotType === CopilotType.GLOBAL,
    copilotApiSlug:
      context.copilotType === CopilotType.GLOBAL
        ? 'global'
        : context.copilotType === CopilotType.REPORT
          ? 'report'
          : 'ad'
  };
};
