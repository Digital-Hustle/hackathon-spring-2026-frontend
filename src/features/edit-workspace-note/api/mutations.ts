import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { noteKeys, extractNoteTitle } from "@/entities/WorkspaceNote";
import type { WorkspaceNote, WorkspaceNoteSummary } from "@/entities/WorkspaceNote";
import { noteApi } from "@/entities/WorkspaceNote/api/noteApi";
import type { JSONContent } from "@tiptap/react";

export function useUpdateNoteMutation(workspaceId: string, noteId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (contentJson: JSONContent) => {
      const title = extractNoteTitle(contentJson);
      return noteApi.updateNote(workspaceId, noteId, { title, contentJson });
    },
    onMutate: async (contentJson) => {
      await qc.cancelQueries({
        queryKey: noteKeys.detail(workspaceId, noteId),
      });

      const previous = qc.getQueryData<WorkspaceNote>(
        noteKeys.detail(workspaceId, noteId),
      );

      const title = extractNoteTitle(contentJson);

      qc.setQueryData<WorkspaceNote>(noteKeys.detail(workspaceId, noteId), (old) =>
        old ? { ...old, contentJson, title } : old,
      );

      qc.setQueryData<WorkspaceNoteSummary[]>(noteKeys.list(workspaceId), (old) =>
        old?.map((n) => (n.id === noteId ? { ...n, title } : n)),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(noteKeys.detail(workspaceId, noteId), context.previous);
      }
      toast.error("Не удалось сохранить заметку");
    },
  });
}
