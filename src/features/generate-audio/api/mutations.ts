import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { audioKeys, audioApi } from "@/entities/WorkspaceAudio";

export function useCreateAudioMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await audioApi.createAudio({ workspaceId });
      return data;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: audioKeys.detail(workspaceId) });
    },
    onError: () => {
      toast.error("Не удалось сгенерировать аудио");
    },
  });
}
