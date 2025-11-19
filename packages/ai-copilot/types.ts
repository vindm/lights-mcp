import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';

export type IChatMessage = {
  id: string;
  role: IChatMessageRole;
  content: string;
  context: {
    adsAccountIds?: string[];
    researchEffort?: string;
  };
  hints?: string[];
  relatedTopics?: string[];
  researchStartedTime?: string;
  researchCompletedTime?: string;
  tasks?: IChatExecutableTask[];
  tasksStream?: string;
  report?: {
    title?: string;
    sections?: {
      title: string;
      hint: string;
      content?: string;
    }[];
  };
  reportStream?: string;
  actions?: IChatAction[];
  hasAppliedActions?: boolean;
  isUpdating?: boolean;
  status?: string | null;
  isBadResponse?: boolean;
  timestamp?: string;
};

export type IChat = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publicKey?: string;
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
  stage: IChatStage | null;
  plan: IChatExecutablePlan;
  adgen_urls?: string[];
  selected_adgen_url_index?: number;
};

export interface IChatExecutablePlan {
  tasks: IChatExecutableTask;
}

export enum IChatExecutableTaskStatus {
  PENDING = 'pending',
  PROGRESS = 'progress',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

export enum IChatStage {
  SENDING = 'sending',
  CLARIFIER = 'clarifier',
  HINTER = 'hinter',
  PLANNER = 'planner',
  SUPERVISOR = 'supervisor',
  RESEARCHER = 'researcher',
  REPORT_PLANNER = 'report_planner',
  REPORT_COMPOSER = 'report_composer',
  TOPICS_GENERATOR = 'topics_generator'
}

export type IChatExecutableTask = {
  task_id: string;
  description: string;
  status: IChatExecutableTaskStatus;
};

export enum CopilotType {
  GLOBAL = 'global',
  REPORT = 'report',
  AD = 'ad'
}

export enum ResearchEffort {
  MINIMAL = 'minimal',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}
