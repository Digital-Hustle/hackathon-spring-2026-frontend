import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { sourceKeys } from "@/entities/Source";
import { sourceApi } from "@/entities/Source/api/sourceApi";

export function useUploadSourceMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => sourceApi.uploadSource(workspaceId, formData),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: sourceKeys.list(workspaceId) });
    },
    onError: () => {
      toast.error("Не удалось загрузить файл");
    },
  });
}
