import {AdBreakdownModelValue} from "../hooks/AdBreakdownModel";

export interface ContentItem {
    id: string;
    createdAt: number;
    updatedAt: number;
    deletedAt: number | null;
    children: string[];
    workspaceId: string;
    description: string;
    data: AdBreakdownModelValue,
    isRoot: boolean;
    isFolder: boolean;
    name: string;
    icon: string | null;
    publicKey: string | null;
    published: boolean;
}
