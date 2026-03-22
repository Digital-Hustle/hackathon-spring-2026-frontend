import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Workspace } from "@/entities/WorkSpace";
import { workspaceKeys, mapWorkspaceDto, workspaceApi } from "@/entities/WorkSpace";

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
