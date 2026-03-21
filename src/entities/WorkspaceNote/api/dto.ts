import type { JSONContent } from "@tiptap/react";

export interface WorkspaceNoteDto {
  id: string;
  workspace_id: string;
  content_json: JSONContent;
  updated_at: string;
}

export interface GetWorkspaceNotesResponseDto {
  items: WorkspaceNoteDto[];
}

export interface GetWorkspaceNoteResponseDto {
  id: string;
  workspace_id: string;
  content_json: JSONContent;
  updated_at: string;
}

export interface CreateWorkspaceNoteRequestDto {
  content_json: JSONContent;
}

export interface UpdateWorkspaceNoteRequestDto {
  content_json: JSONContent;
}
