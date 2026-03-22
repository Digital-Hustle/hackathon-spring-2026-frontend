import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { noteKeys, extractNoteTitle } from "@/entities/WorkspaceNote";
import type { WorkspaceNote, WorkspaceNoteSummary } from "@/entities/WorkspaceNote";
import { noteApi } from "@/entities/WorkspaceNote/api/noteApi";
import type { JSONContent } from "@tiptap/react";

export function useCreateNoteMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (contentJson: JSONContent) =>
      noteApi.createNote(workspaceId, {
        title: extractNoteTitle(contentJson),
        contentJson,
      }),
    onSuccess: ({ data }) => {
      qc.setQueryData<WorkspaceNoteSummary[]>(noteKeys.list(workspaceId), (old = []) => [
        { id: data.id, title: data.title },
        ...old,
      ]);
      qc.setQueryData<WorkspaceNote>(noteKeys.detail(workspaceId, data.id), {
        id: data.id,
        workspaceId: data.workspaceId,
        title: data.title,
        contentJson: data.contentJson,
      });
    },
    onError: () => {
      toast.error("Не удалось создать заметку");
    },
  });
}

export function useDeleteNoteMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (noteId: string) => noteApi.deleteNote(workspaceId, noteId),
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
      toast.error("Не удалось удалить заметку");
    },
  });
}
