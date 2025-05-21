import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';

export type IChatMessage = {
  id: string;
  role: IChatMessageRole;
  content: string;
  hints?: string[];
  actions?: IChatAction[];
  hasAppliedActions?: boolean;
  isUpdating?: boolean;
  status?: string | null;
  isBadResponse?: boolean;
};

export type IChat = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: IChatMessage[];
  state?: IChatState;
};

export enum IChatMessageRole {
  USER = 'user',
  ASSISTANT = 'assistant'
}

export interface IChatAction {
  name: string;
  args: (string | null | AdBreakdownSpecsPeriod)[];
}

export type IChatState = {
  status: string | null;
  adgen_urls?: string[];
  selected_adgen_url_index?: number;
};

export enum CopilotType {
  REPORT = 'report',
  AD = 'ad'
}
