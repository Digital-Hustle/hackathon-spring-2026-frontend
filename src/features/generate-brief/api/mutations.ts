import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { briefKeys, briefApi } from "@/entities/WorkspaceBrief";

export function useCreateBriefMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await briefApi.createReport({ workspaceId });
      return data;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: briefKeys.detail(workspaceId) });
    },
    onError: () => {
      toast.error("Не удалось сгенерировать отчёт");
    },
  });
}
