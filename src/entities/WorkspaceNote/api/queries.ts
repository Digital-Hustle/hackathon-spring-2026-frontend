import { useQuery } from "@tanstack/react-query";
import { noteApi } from "./noteApi";
import type { WorkspaceNote, WorkspaceNoteSummary } from "../model/types/workspaceNote";

export const noteKeys = {
  all: ["workspace-notes"] as const,
  list: (workspaceId: string) => [...noteKeys.all, workspaceId] as const,
  detail: (workspaceId: string, noteId: string) =>
    [...noteKeys.all, workspaceId, noteId] as const,
};

export function useWorkspaceNotesQuery(workspaceId: string) {
  return useQuery({
    queryKey: noteKeys.list(workspaceId),
    queryFn: async (): Promise<WorkspaceNoteSummary[]> => {
      const { data } = await noteApi.getNotes(workspaceId);
      return data.map((dto) => ({
        id: dto.id,
        title: dto.title,
      }));
    },
    enabled: !!workspaceId,
    retry: false,
  });
}

export function useWorkspaceNoteQuery(workspaceId: string, noteId: string) {
  return useQuery({
    queryKey: noteKeys.detail(workspaceId, noteId),
    queryFn: async (): Promise<WorkspaceNote> => {
      const { data } = await noteApi.getNote(workspaceId, noteId);
      return {
        id: data.id,
        workspaceId: data.workspaceId,
        title: data.title,
        contentJson: data.contentJson,
      };
    },
    enabled: !!workspaceId && !!noteId,
    retry: false,
  });
}
