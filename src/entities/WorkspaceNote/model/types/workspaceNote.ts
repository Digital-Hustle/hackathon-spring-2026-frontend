import type { JSONContent } from "@tiptap/react";

export interface WorkspaceNote {
  id: string;
  workspaceId: string;
  title: string;
  contentJson: JSONContent;
}

export interface WorkspaceNoteSummary {
  id: string;
  title: string;
}
