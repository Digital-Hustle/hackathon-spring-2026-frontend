import { $api } from "@/shared/api/api";
import type { CreateNoteRequestDto, NoteDto, UpdateNoteRequestDto } from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const noteApi = {
  getNotes: (workspaceId: string) => $api.get<NoteDto[]>(`${BASE}/${workspaceId}/note`),

  getNote: (workspaceId: string, noteId: string) =>
    $api.get<NoteDto>(`${BASE}/${workspaceId}/note/${noteId}`),

  createNote: (workspaceId: string, data: CreateNoteRequestDto) =>
    $api.post<NoteDto>(`${BASE}/${workspaceId}/note`, data),

  updateNote: (workspaceId: string, noteId: string, data: UpdateNoteRequestDto) =>
    $api.put<NoteDto>(`${BASE}/${workspaceId}/note/${noteId}`, data),

  deleteNote: (workspaceId: string, noteId: string) =>
    $api.delete(`${BASE}/${workspaceId}/note/${noteId}`),
};
