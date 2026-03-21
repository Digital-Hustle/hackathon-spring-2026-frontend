import { $api } from "@/shared/api/api";
import type {
  CreateWorkspaceNoteRequestDto,
  GetWorkspaceNoteResponseDto,
  GetWorkspaceNotesResponseDto,
  UpdateWorkspaceNoteRequestDto,
} from "./dto";

export const noteApi = {
  getNotes: (workspaceId: string) =>
    $api.get<GetWorkspaceNotesResponseDto>(`/workspaces/${workspaceId}/notes`),

  getNote: (workspaceId: string, noteId: string) =>
    $api.get<GetWorkspaceNoteResponseDto>(`/workspaces/${workspaceId}/notes/${noteId}`),

  createNote: (workspaceId: string, data: CreateWorkspaceNoteRequestDto) =>
    $api.post<GetWorkspaceNoteResponseDto>(`/workspaces/${workspaceId}/notes`, data),

  updateNote: (
    workspaceId: string,
    noteId: string,
    data: UpdateWorkspaceNoteRequestDto,
  ) => $api.put(`/workspaces/${workspaceId}/notes/${noteId}`, data),

  deleteNote: (workspaceId: string, noteId: string) =>
    $api.delete(`/workspaces/${workspaceId}/notes/${noteId}`),
};
