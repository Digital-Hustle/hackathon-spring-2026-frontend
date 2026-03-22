import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { workspaceKeys, mapWorkspaceDto } from "@/entities/WorkSpace";
import type { Workspace } from "@/entities/WorkSpace";
import { workspaceApi } from "@/entities/WorkSpace/api/api";

export function useCreateWorkspaceMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<Workspace> => {
      const { data } = await workspaceApi.createWorkspace();
      return mapWorkspaceDto(data);
    },
    onSuccess: (workspace) => {
      qc.setQueryData<Workspace>(workspaceKeys.detail(workspace.id), workspace);
      qc.invalidateQueries({ queryKey: workspaceKeys.list() });
    },
    onError: () => {
      toast.error("Не удалось создать пространство");
    },
  });
}
