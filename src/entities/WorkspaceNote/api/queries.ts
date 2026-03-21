import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { noteApi } from "./noteApi";
import { extractNoteTitle } from "../lib/extractNoteTitle";
import { MOCK_NOTES } from "../model/mocks/noteMocks";
import type { WorkspaceNote, WorkspaceNoteSummary } from "../model/types/workspaceNote";
import type { JSONContent } from "@tiptap/react";

const noteKeys = {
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
      return data.items.map((dto) => ({
        id: dto.id,
        title: extractNoteTitle(dto.content_json),
        updatedAt: dto.updated_at,
      }));
    },
    enabled: !!workspaceId,
    initialData: MOCK_NOTES.map((n) => ({
      id: n.id,
      title: extractNoteTitle(n.contentJson),
      updatedAt: n.updatedAt,
    })),
    initialDataUpdatedAt: 0,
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
        workspaceId: data.workspace_id,
        contentJson: data.content_json,
        updatedAt: data.updated_at,
      };
    },
    enabled: !!workspaceId && !!noteId,
    initialData: MOCK_NOTES.find((n) => n.id === noteId),
    initialDataUpdatedAt: 0,
    retry: false,
  });
}

export function useUpdateNoteMutation(workspaceId: string, noteId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (contentJson: JSONContent) =>
      noteApi.updateNote(workspaceId, noteId, { content_json: contentJson }),
    onMutate: async (contentJson) => {
      await qc.cancelQueries({
        queryKey: noteKeys.detail(workspaceId, noteId),
      });

      const previous = qc.getQueryData<WorkspaceNote>(
        noteKeys.detail(workspaceId, noteId),
      );

      qc.setQueryData<WorkspaceNote>(noteKeys.detail(workspaceId, noteId), (old) =>
        old ? { ...old, contentJson, updatedAt: new Date().toISOString() } : old,
      );

      qc.setQueryData<WorkspaceNoteSummary[]>(noteKeys.list(workspaceId), (old) =>
        old?.map((n) =>
          n.id === noteId
            ? {
                ...n,
                title: extractNoteTitle(contentJson),
                updatedAt: new Date().toISOString(),
              }
            : n,
        ),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(noteKeys.detail(workspaceId, noteId), context.previous);
      }
    },
  });
}

export function useCreateNoteMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (contentJson: JSONContent) =>
      noteApi.createNote(workspaceId, { content_json: contentJson }).catch(() => ({
        data: {
          id: `note-${Date.now()}`,
          workspace_id: workspaceId,
          content_json: contentJson,
          updated_at: new Date().toISOString(),
        },
      })),
    onSuccess: (res) => {
      const note = res.data;
      qc.setQueryData<WorkspaceNoteSummary[]>(noteKeys.list(workspaceId), (old = []) => [
        {
          id: note.id,
          title: extractNoteTitle(note.content_json),
          updatedAt: note.updated_at,
        },
        ...old,
      ]);
      qc.setQueryData<WorkspaceNote>(noteKeys.detail(workspaceId, note.id), {
        id: note.id,
        workspaceId: note.workspace_id,
        contentJson: note.content_json,
        updatedAt: note.updated_at,
      });
    },
  });
}

export function useDeleteNoteMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (noteId: string) =>
      noteApi.deleteNote(workspaceId, noteId).catch(() => {}),
    onMutate: async (noteId) => {
      await qc.cancelQueries({ queryKey: noteKeys.list(workspaceId) });

      const previous = qc.getQueryData<WorkspaceNoteSummary[]>(
        noteKeys.list(workspaceId),
      );

      qc.setQueryData<WorkspaceNoteSummary[]>(noteKeys.list(workspaceId), (old) =>
        old?.filter((n) => n.id !== noteId),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(noteKeys.list(workspaceId), context.previous);
      }
    },
  });
}
