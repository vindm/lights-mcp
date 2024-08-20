import { useQuery, useQueryClient } from '@tanstack/react-query';
import React, { createContext, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

interface ChatWithDataContextType {
  model: AdBreakdownModel | null;
  setModel: React.Dispatch<React.SetStateAction<AdBreakdownModel | null>>;
  visualizationData: any | null;
  setVisualizationData: React.Dispatch<React.SetStateAction<any | null>>;
  tableData: AdBreakdownResult | null;
  setTableData: React.Dispatch<React.SetStateAction<AdBreakdownResult | null>>;
  modelFields: any | null;
  setModelFields: React.Dispatch<React.SetStateAction<any | null>>;
  templates: Record<string, string>;
  setTemplates: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  allAdsAccounts: AdsAccount[] | undefined;
}

export const ChatWithDataContext = createContext<ChatWithDataContextType | undefined>(undefined);

export const ChatWithDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [model, setModel] = useState<AdBreakdownModel | null>(null);
  const [visualizationData, setVisualizationData] = useState<any | null>(null);
  const [tableData, setTableData] = useState<AdBreakdownResult | null>(null);
  const [modelFields, setModelFields] = useState<any | null>(null);
  const [templates, setTemplates] = useState<Record<string, string>>(null);

  return (
    <ChatWithDataContext.Provider
      value={{
        model,
        setModel,
        visualizationData,
        setVisualizationData,
        tableData,
        setTableData,
        modelFields,
        setModelFields,
        templates,
        setTemplates
      }}
    >
      {children}
    </ChatWithDataContext.Provider>
  );
};
