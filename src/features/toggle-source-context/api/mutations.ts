import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { sourceKeys } from "@/entities/Source";
import type { Source } from "@/entities/Source";
import { sourceApi } from "@/entities/Source/api/sourceApi";

export function useToggleSourceMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ sourceId, isSelected }: { sourceId: string; isSelected: boolean }) =>
      sourceApi.toggleDocumentActivity(workspaceId, sourceId, {
        isActive: isSelected,
      }),
    onMutate: async ({ sourceId, isSelected }) => {
      await qc.cancelQueries({ queryKey: sourceKeys.list(workspaceId) });

      const previous = qc.getQueryData<Source[]>(sourceKeys.list(workspaceId));

      qc.setQueryData<Source[]>(sourceKeys.list(workspaceId), (old) =>
        old?.map((s) =>
          s.id === sourceId ? { ...s, includedInContext: isSelected } : s,
        ),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(sourceKeys.list(workspaceId), context.previous);
      }
      toast.error("Не удалось переключить источник");
    },
  });
}

export function useToggleAllSourcesMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      sourceIds,
      isSelected,
    }: {
      sourceIds: string[];
      isSelected: boolean;
    }) => {
      await Promise.allSettled(
        sourceIds.map((id) =>
          sourceApi.toggleDocumentActivity(workspaceId, id, {
            isActive: isSelected,
          }),
        ),
      );
    },
    onMutate: async ({ isSelected }) => {
      await qc.cancelQueries({ queryKey: sourceKeys.list(workspaceId) });

      const previous = qc.getQueryData<Source[]>(sourceKeys.list(workspaceId));

      qc.setQueryData<Source[]>(sourceKeys.list(workspaceId), (old) =>
        old?.map((s) => ({ ...s, includedInContext: isSelected })),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(sourceKeys.list(workspaceId), context.previous);
      }
      toast.error("Не удалось переключить источники");
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: sourceKeys.list(workspaceId) });
    },
  });
}
