import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { audioApi } from "./audioApi";
import { MOCK_AUDIO } from "../model/mocks/audioMocks";
import type { WorkspaceAudio } from "../model/types/workspaceAudio";

const audioKeys = {
  all: ["workspace-audio"] as const,
  detail: (workspaceId: string) => [...audioKeys.all, workspaceId] as const,
};

function mapDto(dto: {
  id: string;
  workspace_id: string;
  audio_url: string;
  duration_seconds: number;
}): WorkspaceAudio {
  return {
    id: dto.id,
    workspaceId: dto.workspace_id,
    audioUrl: dto.audio_url,
    durationSeconds: dto.duration_seconds,
  };
}

export function useWorkspaceAudioQuery(workspaceId: string) {
  return useQuery({
    queryKey: audioKeys.detail(workspaceId),
    queryFn: async (): Promise<WorkspaceAudio> => {
      try {
        const { data } = await audioApi.getAudio(workspaceId);
        const mapped = mapDto(data);
        if (mapped.audioUrl) return mapped;
        return MOCK_AUDIO;
      } catch {
        return MOCK_AUDIO;
      }
    },
    enabled: !!workspaceId,
    initialData: MOCK_AUDIO,
    initialDataUpdatedAt: 0,
    retry: false,
  });
}

export function useCreateAudioMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (sourceIds: string[]) => {
      const { data } = await audioApi.createAudio(workspaceId, {
        source_ids: sourceIds,
      });
      return mapDto(data);
    },
    onSuccess: (audio) => {
      qc.setQueryData<WorkspaceAudio>(audioKeys.detail(workspaceId), audio);
    },
  });
}

export function useRegenerateAudioMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (sourceIds: string[]) => {
      const { data } = await audioApi.regenerateAudio(workspaceId, {
        source_ids: sourceIds,
      });
      return mapDto(data);
    },
    onSuccess: (audio) => {
      qc.setQueryData<WorkspaceAudio>(audioKeys.detail(workspaceId), audio);
    },
  });
}
