import type { JSONContent } from "@tiptap/react";

export interface WorkspaceNote {
  id: string;
  workspaceId: string;
  contentJson: JSONContent;
  updatedAt: string;
}

export interface WorkspaceNoteSummary {
  id: string;
  title: string;
  updatedAt: string;
}
