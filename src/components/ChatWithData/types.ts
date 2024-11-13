import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';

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
};
