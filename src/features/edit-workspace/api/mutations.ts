import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  infiniteListKey,
  mapWorkspaceDto,
  updateWorkspaceInPages,
  workspaceKeys,
} from "@/entities/WorkSpace";
import type { Workspace, InfiniteWorkspaces } from "@/entities/WorkSpace";
import { editWorkspaceApi } from "./api";

export function useUpdateWorkspaceMutation(id: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ title }: { title: string }) => {
      const currentWorkspace =
        qc.getQueryData<Workspace>(workspaceKeys.detail(id)) ??
        qc
          .getQueryData<InfiniteWorkspaces>(infiniteListKey)
          ?.pages.flatMap((page) => page.items)
          .find((workspace) => workspace.id === id);

      if (!currentWorkspace) {
        throw new Error("Workspace not found in cache");
      }

      const { data } = await editWorkspaceApi.updateWorkspace(id, {
        id: currentWorkspace.id,
        title,
        cardType: currentWorkspace.cardType,
        icon: currentWorkspace.icon,
        type: currentWorkspace.type,
        isFavourite: String(currentWorkspace.isFavourite),
        createdAt: currentWorkspace.createdAt,
      });

      return mapWorkspaceDto(data);
    },
    onMutate: async ({ title }) => {
      await qc.cancelQueries({ queryKey: workspaceKeys.detail(id) });
      await qc.cancelQueries({ queryKey: infiniteListKey });

      const previousDetail = qc.getQueryData<Workspace>(workspaceKeys.detail(id));
      const previousList = qc.getQueryData<InfiniteWorkspaces>(infiniteListKey);

      qc.setQueryData<Workspace>(workspaceKeys.detail(id), (old) =>
        old
          ? {
              ...old,
              title,
            }
          : old,
      );

      qc.setQueryData<InfiniteWorkspaces>(infiniteListKey, (old) =>
        updateWorkspaceInPages(old, id, (workspace) => ({ ...workspace, title })),
      );

      return { previousDetail, previousList };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousDetail) {
        qc.setQueryData(workspaceKeys.detail(id), context.previousDetail);
      }
      if (context?.previousList) {
        qc.setQueryData(infiniteListKey, context.previousList);
      }
      toast.error("Не удалось сохранить изменения");
    },
    onSuccess: (workspace) => {
      qc.setQueryData(workspaceKeys.detail(id), workspace);
      qc.setQueryData<InfiniteWorkspaces>(infiniteListKey, (old) =>
        updateWorkspaceInPages(old, id, () => workspace),
      );
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: workspaceKeys.list() });
    },
  });
}
