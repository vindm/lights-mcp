'use client';
import React, { createContext, useState } from 'react';
import { AdCreative } from '#/packages/ad-creative/types/AdCreative'; // Assuming this is the correct import for the ad object
import { IChatState } from '#/packages/ai-copilot/types';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';

interface ChatWithDataContextType {
  shared?: boolean;
  model: AdBreakdownModel | null;
  setModel: React.Dispatch<React.SetStateAction<AdBreakdownModel | null>>;
  templates: Record<string, string>;
  setTemplates: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  ad: AdCreative | null;
  setAd: React.Dispatch<React.SetStateAction<AdCreative | null>>;
  adChatState: IChatState;
  setAdChatState: React.Dispatch<React.SetStateAction<IChatState>>;
  globalChatState: IChatState;
  setGlobalChatState: React.Dispatch<React.SetStateAction<IChatState>>;
  reportChatState: IChatState;
  setReportChatState: React.Dispatch<React.SetStateAction<IChatState>>;
  currency?: string;
}

export const ChatWithDataContext = createContext<ChatWithDataContextType>({});

export const ChatWithDataProvider: React.FC<{
  children: React.ReactNode;
  shared?: boolean;
}> = ({ children, shared = false }) => {
  const [model, setModel] = useState<AdBreakdownModel | null>(null);
  const [templates, setTemplates] = useState<Record<string, string> | null>(null);
  const [ad, setAd] = useState<AdCreative | null>(null);
  const [adChatState, setAdChatState] = useState<IChatState>({
    status: null,
    adgen_urls: [],
    selected_adgen_url_index: -1
  });
  const [reportChatState, setReportChatState] = useState<IChatState>({ status: null });
  const [globalChatState, setGlobalChatState] = useState<IChatState & { plan: any[] }>({
    status: null,
    plan: []
  });

  return (
    <ChatWithDataContext.Provider
      value={{
        shared,
        model,
        setModel,
        templates,
        setTemplates,
        ad,
        setAd,
        adChatState,
        setAdChatState,
        reportChatState,
        setReportChatState,
        globalChatState,
        setGlobalChatState
      }}
    >
      {children}
    </ChatWithDataContext.Provider>
  );
};
