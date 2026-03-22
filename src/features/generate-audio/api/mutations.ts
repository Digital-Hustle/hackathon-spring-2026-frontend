import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { audioKeys } from "@/entities/WorkspaceAudio";
import { audioApi } from "@/entities/WorkspaceAudio/api/audioApi";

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
