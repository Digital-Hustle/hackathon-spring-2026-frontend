import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { InfiniteWorkspaces } from "@/entities/WorkSpace";
import {
  infiniteListKey,
  updateWorkspaceInPages,
  workspaceApi,
} from "@/entities/WorkSpace";

export function useToggleFavoriteMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isFavourite }: { id: string; isFavourite: boolean }) =>
      workspaceApi.updateWorkspace(id, { isFavourite }),
    onMutate: async ({ id, isFavourite }) => {
      await qc.cancelQueries({ queryKey: infiniteListKey });

      const previous = qc.getQueryData<InfiniteWorkspaces>(infiniteListKey);

      qc.setQueryData<InfiniteWorkspaces>(infiniteListKey, (old) =>
        updateWorkspaceInPages(old, id, (ws) => ({ ...ws, isFavourite })),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(infiniteListKey, context.previous);
      }
      toast.error("Не удалось обновить избранное");
    },
  });
}
