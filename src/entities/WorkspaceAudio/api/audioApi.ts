import { $api } from "@/shared/api/api";
import type { AudioResponseDto, CreateAudioRequestDto } from "./dto";

const BASE = "workspace-processor/api/v1/audio";

export const audioApi = {
  getAudio: (workspaceId: string) => $api.get<AudioResponseDto>(`${BASE}/${workspaceId}`),

  createAudio: (data: CreateAudioRequestDto) => $api.post<AudioResponseDto>(BASE, data),
};
