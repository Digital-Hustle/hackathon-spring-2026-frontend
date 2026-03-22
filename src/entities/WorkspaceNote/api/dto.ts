import type { JSONContent } from "@tiptap/react";

export interface NoteDto {
  id: string;
  workspaceId: string;
  title: string;
  contentJson: JSONContent;
}

export interface CreateNoteRequestDto {
  title: string;
  contentJson: JSONContent;
}

export interface UpdateNoteRequestDto {
  title: string;
  contentJson: JSONContent;
}
