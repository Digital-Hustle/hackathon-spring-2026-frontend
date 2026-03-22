import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { audioApi } from "./audioApi";
import type { AudioResponseDto } from "./dto";
import type { WorkspaceAudio } from "../model/types/workspaceAudio";

export const audioKeys = {
  all: ["workspace-audio"] as const,
  detail: (workspaceId: string) => [...audioKeys.all, workspaceId] as const,
};

function mapAudioDto(dto: AudioResponseDto): WorkspaceAudio {
  return {
    audioUrl: dto.url,
    durationSeconds: dto.duration,
  };
}

export function useWorkspaceAudioQuery(workspaceId: string) {
  return useQuery({
    queryKey: audioKeys.detail(workspaceId),
    queryFn: async (): Promise<WorkspaceAudio | null> => {
      try {
        const { data } = await audioApi.getAudio(workspaceId);
        return mapAudioDto(data);
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!workspaceId,
    retry: false,
  });
}
