import { $testaudio } from "@/shared/api/api";
import type { CreateNoteRequestDto, NoteDto, UpdateNoteRequestDto } from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const noteApi = {
  getNotes: (workspaceId: string) =>
    $testaudio.get<NoteDto[]>(`${BASE}/${workspaceId}/note`),

  getNote: (workspaceId: string, noteId: string) =>
    $testaudio.get<NoteDto>(`${BASE}/${workspaceId}/note/${noteId}`),

  createNote: (workspaceId: string, data: CreateNoteRequestDto) =>
    $testaudio.post<NoteDto>(`${BASE}/${workspaceId}/note`, data),

  updateNote: (workspaceId: string, noteId: string, data: UpdateNoteRequestDto) =>
    $testaudio.put<NoteDto>(`${BASE}/${workspaceId}/note/${noteId}`, data),

  deleteNote: (workspaceId: string, noteId: string) =>
    $testaudio.delete(`${BASE}/${workspaceId}/note/${noteId}`),
};
